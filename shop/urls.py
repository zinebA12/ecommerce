from django.urls import path
from shop.views import index,detail,checkout,produit

urlpatterns = [
    path('', index, name="home"),
    path('<int:myid>', detail, name = "detail"),
    path("checkout", checkout,name="checkout"),
    path('produit',produit , name='produit')
]
