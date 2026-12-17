using System.Collections.Generic;
using Transpose.Core;
using static Transpose.Core.dom;

using ContactsApp.Contacts;
using UIMaker;

public static class Program
{
    private static int idCounter = 0;
    private static HTMLElement createContainer = UI.div();
    private static HTMLElement contactsContainer = UI.div();

    private static List<Contact> contacts = new List<Contact>();

    static void addContact(string name, string email, string phone) 
    {
        Contact contact = new Contact(
            name,
            email,
            phone,
            idCounter
        );
        contacts.Add(contact);
        idCounter += 1;
        save();
    }

    static void save() 
    {
        localStorage.setItem("contactsAppIdCounter", idCounter.ToString());
    }

    static void load()
    {
        string idCounterStr = localStorage.getItem("contactsAppIdCounter");
        if(idCounterStr != null) {
            if (int.TryParse(idCounterStr, out int output))
            {
                System.Console.WriteLine(output);
                idCounter = output;
            }
        }
    }

    static void buildCreatePart()
    {
        createContainer.classList.add("container");
        UI.text("create box", createContainer);
    }
    static void rerender(List<Contact> contacts)
    {
        contactsContainer.innerHTML = "";
        foreach (Contact contact in contacts)
        {
            var box = UI.div(contactsContainer);
            box.classList.add("contactBox");
            UI.header(contact.Name, 2, box);
        }
    }

    private static void Main()
    {
        contactsContainer.classList.add("container");
        buildCreatePart();

        load();

        addContact(
            "John",
            "exampleJohn@exampleMain.com",
            "???"
        );
        addContact(
            "Eva",
            "exampleEva@exampleMain.com",
            "???"
        );

        rerender(contacts);
    }
}
