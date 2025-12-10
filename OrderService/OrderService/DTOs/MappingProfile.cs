using AutoMapper;
using OrderService.Models;
using OrderService.DTOs;

namespace OrderService.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // MenuItem
            CreateMap<MenuItem, MenuItemDto>().ReverseMap();
            CreateMap<MenuItem, MenuItemCreateDto>().ReverseMap();
            CreateMap<MenuItem, MenuItemUpdateDto>().ReverseMap();

            // OrderMenuItem
            CreateMap<OrderMenuItem, OrderMenuItemDto>().ReverseMap();
            CreateMap<OrderMenuItem, OrderMenuItemCreateDto>().ReverseMap();
            CreateMap<OrderMenuItem, OrderMenuItemUpdateDto>().ReverseMap();

            // Order
            CreateMap<Order, OrderDto>().ReverseMap();
            CreateMap<Order, OrderCreateDto>().ReverseMap();
            CreateMap<Order, OrderUpdateDto>().ReverseMap();

            // Payment
            CreateMap<Payment, PaymentDto>().ReverseMap();
            CreateMap<Payment, PaymentCreateDto>().ReverseMap();
            CreateMap<Payment, PaymentUpdateDto>().ReverseMap();
        }
    }
}
