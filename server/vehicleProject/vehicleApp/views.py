from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from vehicleApp.models import Customer,Service
from vehicleApp.serializers import CustomerSerializer,ServiceSerializer
from rest_framework.decorators import action

# Create your views here.
class CustomerView(ModelViewSet):
    serializer_class=CustomerSerializer
    queryset=Customer.objects.all()

    @action(methods=['POST'],detail=True)
    def add_service(self,request,*args,**kwargs):
        customer=Customer.objects.get(id=kwargs.get("pk"))
        serializer=ServiceSerializer(data=request.data)
        if serializer.is_valid():
            Service.objects.create(**serializer.validated_data,customer=customer)
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
    
    @action(methods=['GET'],detail=True)
    def list_services(self,request,*args,**kwargs):
        customer=Customer.objects.get(id=kwargs.get("pk"))
        services=Service.objects.filter(customer=customer)
        serializer=ServiceSerializer(services,many=True)
        return Response(data=serializer.data)


class ServiceView(ModelViewSet):
    serializer_class=ServiceSerializer
    queryset=Service.objects.all()
