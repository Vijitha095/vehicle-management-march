from vehicleApp.models import Customer,Service
from rest_framework import serializers

class CustomerSerializer(serializers.ModelSerializer):
    # list_services=ServiceSerializer(read_only=True,many=True)
    total_amount=serializers.IntegerField(read_only=True)
    class Meta:
        model=Customer
        fields="__all__"

class ServiceSerializer(serializers.ModelSerializer):
    customer=CustomerSerializer(read_only=True)
    class Meta:
        model=Service
        fields="__all__"

