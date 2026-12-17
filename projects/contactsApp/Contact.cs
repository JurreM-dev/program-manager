namespace ContactsApp.Contacts;

public class Contact
{
    public string Name { get; set; }
    public string Email { get; set; }
    public string Phone { get; set; }
    public int Id { get; set; }

    public Contact(string name, string email, string phone, int id)
    {
        Name = name;
        Email = email;
        Phone = phone;
        Id = id;
    }
}