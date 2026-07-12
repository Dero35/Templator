import {
      Command,
      CommandInput,
      CommandList,
      CommandEmpty,
      CommandGroup,
      CommandItem,
    } from "@/components/ui/command"
import { useState } from "react"
  
    // TypeScript type for template result
    interface Template {
      id: number
      title: string
      body: string
    }

    function App() {
      const [query, setQuery] = useState('')
      const [results, setResults] = useState<Template[]>([])

      // Called every time the search 1input changes 
      async function handleSearch(value: string) {
        setQuery(value)

        if (value.trim() === '') {
          setResults([])
          return
        }

        // IPC bridge to main process -> return data 
        const found = await window.api.searchTemplates(value)
        setResults(found)
      }

      return (
        <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-8">
          <Command shouldFilter={false} className="rounded-xl border border-zinc-700 shadow-2xl w-full max-w-xl">
            <CommandInput 
              placeholder="Search templates..." 
              value={query}
              onValueChange={handleSearch}
            />
            <CommandList>
              <CommandEmpty>No templates found.</CommandEmpty>
              {results.length > 0 && (
                <CommandGroup heading="Results">
                  {results.map(template => (
                    <CommandItem key={template.id}>
                      {template.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </div>
      )
    }
  
    export default App
