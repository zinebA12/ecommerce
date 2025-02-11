from django.shortcuts import render
from .models import Produit,Commande
from django.core.paginator import Paginator
# Create your views here.
def index(request):
    produit_objet = Produit.objects.all()
    item_name = request.GET.get('item-name')
    if item_name!='' and item_name is not None:
        produit_objet = Produit.objects.filter(titre__icontains = item_name)
    paginator = Paginator(produit_objet,4)
    page = request.GET.get('page')
    produit_objet = paginator.get_page(page)
    return render(request, 'shop/index.html',{'produit_objet':  produit_objet})

def produit(request):
    produit_objet = Produit.objects.all()
    item_name = request.GET.get('item-name')
    if item_name!='' and item_name is not None:
        produit_objet = Produit.objects.filter(titre__icontains = item_name)
    paginator = Paginator(produit_objet,4)
    page = request.GET.get('page')
    produit_objet = paginator.get_page(page)
    return render(request, 'shop/produit.html',{'produit_objet':  produit_objet})

def detail(request, myid):
    produit_objet = Produit.objects.get(id=myid)
    return render(request, 'shop/detail.html', {'produit':produit_objet})
def checkout(request):
    if request.method == "POST":
        items = request.POST.get('items')
        nom = request.POST.get('nom')
        email = request.POST.get('email')
        adresse = request.POST.get('adresse')
        ville = request.POST.get('ville')
        pays = request.POST.get('pays')
        zipcode = request.POST.get('zipcode')
        total = request.POST.get('total')
        com = Commande(items=items, total=total, nom=nom,email=email, adresse=adresse, ville=ville, pays=pays, zipcode=zipcode)
        com.save()
    return render(request,"shop/checkout.html")
