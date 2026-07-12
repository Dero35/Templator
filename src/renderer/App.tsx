import {
      Command,
      CommandInput,
      CommandList,
      CommandEmpty,
      CommandGroup,
      CommandItem,
    } from "@/components/ui/command"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
    } from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"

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
      const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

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
          <Command shouldFilter={false} className="border border-zinc-700 shadow-2xl w-full max-w-xl lg:max-w-3xl xl:max-w-5xl">
            <CommandInput 
              placeholder="Search templates..." 
              value={query}
              onValueChange={handleSearch}
            />
            <CommandList className="max-h-[300px] lg:max-h-[500px]">
              <CommandEmpty>No templates found.</CommandEmpty>
              {results.length > 0 && (
                <CommandGroup heading="Results">
                  {results.map(template => (
                    <CommandItem 
                      key={template.id}
                      onSelect={() => setSelectedTemplate(template)}
                      className="cursor-pointer"
                    >
                      {template.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
          <Dialog open={selectedTemplate != null} onOpenChange={(open) => !open && setSelectedTemplate(null)}>
            <DialogContent className="sm:max-w-xl lg:max-w-3xl xl:max-w-5xl">
              <DialogHeader>
                <DialogTitle>{selectedTemplate?.title}</DialogTitle>
              </DialogHeader>
              <div className="whitespace-pre-wrap text-sm text-zinc-900 overflow-y-auto max-h-[50vh] lg:max-h-[70vh] pr-2">
                {selectedTemplate?.body}
              </div>
              <div className="flex justify-end mt-4">
                <Button onClick={() => setSelectedTemplate(null)}>
                  Close
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )
    }
  
    export default App
