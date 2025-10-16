
#call_history/urls.py
from django.urls import path
from .views import CallHistoryListCreateView

urlpatterns = [
    path('', CallHistoryListCreateView.as_view(), name='call-history-list-create'),
]
