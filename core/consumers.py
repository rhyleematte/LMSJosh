import json
from channels.generic.websocket import AsyncWebsocketConsumer

# Global state dictionaries mapped by classroom_id
presentation_states = {}

class PresentationConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        self.classroom_id = self.scope['url_route']['kwargs']['class_id']
        self.room_group_name = f'presentation_{self.classroom_id}'
        
        # Initialize state for this classroom if it doesn't exist
        if self.classroom_id not in presentation_states:
            presentation_states[self.classroom_id] = {
                'current_slide': 0,
                'is_presenting': False
            }

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()
        
        # Emit initial state to connected client
        state = presentation_states[self.classroom_id]
        await self.send(text_data=json.dumps({
            'type': 'presentation_state',
            'currentSlide': state['current_slide'],
            'isPresenting': state['is_presenting']
        }))

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        data = json.loads(text_data)
        action = data.get('action')
        state = presentation_states[self.classroom_id]
        
        # Broadly handle teacher presenter actions
        if action == 'start_presentation':
            state['is_presenting'] = True
        elif action == 'stop_presentation':
            state['is_presenting'] = False
            state['current_slide'] = 0
        elif action == 'change_slide':
            state['current_slide'] = data.get('slideIndex', 0)
            
        # Broadcast the new state to all listeners in the group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'broadcast_state',
                'currentSlide': state['current_slide'],
                'isPresenting': state['is_presenting']
            }
        )
        
    async def broadcast_state(self, event):
        await self.send(text_data=json.dumps({
            'type': 'presentation_state',
            'currentSlide': event['currentSlide'],
            'isPresenting': event['isPresenting']
        }))
