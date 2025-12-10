namespace OrderService.MenuSync
{
    public enum MenuItemOperation
    {
        Create,
        Update,
        Delete
    }

    public class MenuItemMessage
    {
        public MenuItemOperation Operation { get; set; }
        public Models.MenuItem MenuItem { get; set; }
    }
}
