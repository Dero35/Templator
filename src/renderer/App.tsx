import {
      Command,
      CommandInput,
      CommandList,
      CommandEmpty,
      CommandGroup,
      CommandItem,
    } from "@/components/ui/command"
  
    function App() {
      return (
        <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-8">
          <Command className="rounded-xl border border-zinc-700 shadow-2xl w-full max-w-xl">
            <CommandInput placeholder="Search templates..." />
            <CommandList>
              <CommandEmpty>No templates found.</CommandEmpty>
              <CommandGroup heading="Refunds">
                <CommandItem>Refund Policy Template</CommandItem>
                <CommandItem>Partial Refund Response</CommandItem>
              </CommandGroup>
              <CommandGroup heading="Shipping">
                <CommandItem>Delivery Delay Apology</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      )
    }
  
    export default App
