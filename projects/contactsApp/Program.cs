using Transpose.Core;
using static Transpose.Core.dom;

using ContactsApp.Contacts;

public static class Program
{
    private static void Main()
    {
        Contact contact = new Contact(
            "John",
            "exampleJohn@exampleMain.com",
            "???"
        );
        document.body.innerHTML = @"
            <main>
                <h1>webOS Contacts</h1>
                <p>Built using C# and Transpose.</p>
            </main>
        ";

        System.Console.WriteLine(contact.Name);
    }
}
