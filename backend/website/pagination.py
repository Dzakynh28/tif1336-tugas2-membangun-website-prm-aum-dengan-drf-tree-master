from rest_framework.pagination import PageNumberPagination


class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_query_param = "page"