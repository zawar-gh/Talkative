#call_history/views.py
from rest_framework import generics, permissions
from .models import CallHistory
from .serializers import CallHistorySerializer

class CallHistoryListCreateView(generics.ListCreateAPIView):
    serializer_class = CallHistorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CallHistory.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
