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

    private static bool loaded = false;

    private static List<Contact> contacts = new List<Contact>();

    static void addContact(string name, string email, string phone) 
    {
        if(!loaded) {
            return;
        }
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
        if(!loaded) {
            return;
        } 
        localStorage.setItem("contactsAppIdCounter", idCounter.ToString());
        LocalForage.setItem("contactsAppSavedContacts", BrowserJSON.stringify(contacts.ToArray()));
    }

    static async void load()
    {
        string idCounterStr = localStorage.getItem("contactsAppIdCounter");
        if(idCounterStr != null) {
            if (int.TryParse(idCounterStr, out int output))
            {
                System.Console.WriteLine(output);
                idCounter = output;
            }
        }
        string savedContacts = await LocalForage.getItem("contactsAppSavedContacts");
        loaded = true;
        if(savedContacts == null) {
            return;
        }
        contacts = new List<Contact>(BrowserJSON.parse(savedContacts));
        rerender(contacts);
    }

    static void buildCreatePart()
    {
        createContainer.classList.add("container");
        UI.header("Add contact", 1, createContainer);
        var nameIn = UI.input("name...", false, createContainer);
        var mailIn = UI.input("email...", false, createContainer);
        var phoneIn = UI.input("phone number...", false, createContainer);
        var confirmBtn = UI.btn("add", createContainer);
        confirmBtn.addEventListener("click", () => {
            createProcessor(nameIn, mailIn, phoneIn);
        });
    }

    static void createProcessor(HTMLInputElement nameIn, HTMLInputElement mailIn, HTMLInputElement phoneIn)
    {
        addContact(
            nameIn.value,
            mailIn.value,
            phoneIn.value
        );
        rerender(contacts);
    }

    static void rerender(List<Contact> contacts)
    {
        contactsContainer.innerHTML = "";
        UI.header("Contacts", 1, contactsContainer);
        foreach (Contact contact in contacts)
        {
            var box = UI.div(contactsContainer);
            box.classList.add("contactBox");
            UI.header(contact.Name, 2, box);
            UI.text($"email: {contact.Email}", box);
            UI.text($"phone: {contact.Phone}", box);

            var deleteBtn = UI.btn("X", box);
            deleteBtn.classList.add("deleteBtn");
            deleteBtn.addEventListener("click", () => {
                contacts.Remove(contact);
                rerender(contacts);
                save();
            });
        }
    }

    private static void Main()
    {
        contactsContainer.classList.add("container");
        buildCreatePart();

        load();

        rerender(contacts);
    }
}
