from django.shortcuts import render


def index(request):
    context = {
        'headers': ['Name', 'Role', 'Phone', 'Status'],
        'rows': [],
    }
    return render(request, 'employees/index.html', context)
