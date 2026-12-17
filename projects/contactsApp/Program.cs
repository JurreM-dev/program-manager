using System.Collections.Generic;
using Transpose.Core;
using static Transpose.Core.dom;

using ContactsApp.Contacts;
using UIMaker;

public static class Program
{
    static void rerender(List<Contact> contacts)
    {
        document.body.innerHTML = "";
        var contactsContainer = UI.div();
        contactsContainer.classList.add("contactsList");
        foreach (Contact contact in contacts)
        {
            var box = UI.div(contactsContainer);
            box.classList.add("contactBox");
            UI.header(contact.Name, 2, box);
        }
    }

    private static void Main()
    {
        List<Contact> contacts = new List<Contact>();

        Contact contact = new Contact(
            "John",
            "exampleJohn@exampleMain.com",
            "???"
        );
        contacts.Add(contact);
        Contact contact2 = new Contact(
            "Eva",
            "exampleEva@exampleMain.com",
            "???"
        );
        contacts.Add(contact2);

        rerender(contacts);
        rerender(contacts);
        System.Console.WriteLine(contact.Name);
    }
}
