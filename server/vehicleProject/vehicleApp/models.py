from django.db import models

# Create your models here.
class Customer(models.Model):
    customer_name=models.CharField(max_length=100)
    phone=models.CharField(max_length=20)
    vehicle_no=models.CharField(max_length=20)
    image=models.ImageField(upload_to="media")

    # def list_services(self):
    #     return Service.objects.filter(customer=self)
        # return self.service_set.all()

    def total_amount(self):
        services=Service.objects.filter(customer=self)  # [obj1,obj2]
        amount_list=[service.amount for service in services]  #[1000,2000]
        return sum(amount_list)

class Service(models.Model):
    customer=models.ForeignKey(Customer,on_delete=models.CASCADE)
    title=models.CharField(max_length=100)
    description=models.CharField(max_length=200)
    status=models.CharField(max_length=100,default="pending")
    amount=models.PositiveIntegerField()
    date=models.DateField()