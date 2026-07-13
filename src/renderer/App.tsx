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

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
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
      const [newTitle, setNewTitle] = useState('')
      const [newBody, setNewBody] = useState('')
      const [newCategory, setNewCategory] = useState('')
      const [newTags, setNewTags] = useState('')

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
                <Button 
                  className="ms-4"
                  onClick={() => {
                    if (selectedTemplate) {
                      navigator.clipboard.writeText(selectedTemplate.body)
                      setSelectedTemplate(null)
                    }
                  }}
                >
                  Copy
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <div className="fixed top-6 right-6">
            <Drawer swipeDirection="right">
              <DrawerTrigger render={<Button variant="outline">Manage Templates</Button>}></DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerClose render={<Button variant="outline" className="mb-5">Close</Button>}></DrawerClose>
                  <DrawerTitle>Template Manager</DrawerTitle>
                  <DrawerDescription>Add new templates or remove existing ones</DrawerDescription>
                </DrawerHeader>
                <div className="p-4 space-y-6 flex-1 overflow-y-auto">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      await window.api.addTemplate(newTitle, newBody, newCategory, newTags) 

                      setNewTitle('')
                      setNewBody('')
                      setNewCategory('')
                      setNewTags('')

                      console.log("Template saved successfully!");
                      
                    }}
                    className="space-y-4"
                  >
                    <div className="space-y2">
                      <Label className="mb-2" htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g. Refund Policy"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="mb-2" htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          placeholder="e.g. Shipping"
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="mb-2" htmlFor="tags">Tags</Label>
                        <Input
                          id="tags"
                          placeholder="e.g. delay, apology"
                          value={newTags}
                          onChange={(e) => setNewTags(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="mb-2" htmlFor="body">Template Body</Label>
                      <Textarea
                        id="body"
                        placeholder="Type the full template here..."
                        className="min-h-fit"
                        value={newBody}
                        onChange={(e) => setNewBody(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">Save template</Button>
                  </form>  
                </div>               
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      )
    }
  
    export default App
