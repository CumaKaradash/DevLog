"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { X } from "lucide-react"
import { useState } from "react"

interface PostSettingsProps {
  tags: string[]
  onTagsChange: (tags: string[]) => void
  isDraft: boolean
  onDraftChange: (isDraft: boolean) => void
  isSilent: boolean
  onSilentChange: (isSilent: boolean) => void
}

export function PostSettings({
  tags,
  onTagsChange,
  isDraft,
  onDraftChange,
  isSilent,
  onSilentChange,
}: PostSettingsProps) {
  const [newTag, setNewTag] = useState("")

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      onTagsChange([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter((tag) => tag !== tagToRemove))
  }

  return (
    <div className="space-y-6">
      {/* Publish settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Publish Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Save as draft</Label>
              <p className="text-sm text-muted-foreground">The post will not be published</p>
            </div>
            <Switch checked={isDraft} onCheckedChange={onDraftChange} />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Publish silently</Label>
              <p className="text-sm text-muted-foreground">Hide social notifications</p>
            </div>
            <Switch checked={isSilent} onCheckedChange={onSilentChange} disabled={isDraft} />
          </div>
        </CardContent>
      </Card>

      {/* Etiketler */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add a tag..."
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addTag()
                }
              }}
            />
            <Button onClick={addTag} size="sm">
              Add
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                {tag}
                <Button variant="ghost" size="sm" className="h-auto p-0 w-4 h-4" onClick={() => removeTag(tag)}>
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Post statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Word count:</span>
            <span className="font-medium">0</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Character count:</span>
            <span className="font-medium">0</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Reading time:</span>
            <span className="font-medium">~1 min</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
