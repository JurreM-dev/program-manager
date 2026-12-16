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
        var container = UI.div();
        foreach (Contact contact in contacts)
        {
            UI.text(contact.Name, container);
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
