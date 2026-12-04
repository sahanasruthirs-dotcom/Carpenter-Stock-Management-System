from django.shortcuts import render


def index(request):
    context = {
        'headers': ['Customer Name', 'Phone', 'Address', 'Orders'],
        'rows': [],
    }
    return render(request, 'customers/index.html', context)
