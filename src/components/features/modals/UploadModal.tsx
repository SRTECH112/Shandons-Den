"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Image as ImageIcon, Video, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function UploadModal({ children }: { children: React.ReactNode }) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [open, setOpen] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleUpload = () => {
    setIsUploading(true)
    // Fake upload
    setTimeout(() => {
      setIsUploading(false)
      setOpen(false)
      setFile(null)
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md glass-card border-white/10">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" /> Upload New Content
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Drag & Drop Area */}
          <div 
            className={cn(
              "relative border-2 border-dashed rounded-xl p-8 transition-colors flex flex-col items-center justify-center text-center cursor-pointer",
              dragActive ? "border-primary bg-primary/5" : "border-white/10 hover:bg-white/5",
              file ? "border-green-500/50 bg-green-500/5" : ""
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => !file && document.getElementById('file-upload')?.click()}
          >
            <input 
              id="file-upload" 
              type="file" 
              className="hidden" 
              onChange={(e) => e.target.files && setFile(e.target.files[0])}
            />
            
            <AnimatePresence mode="wait">
              {file ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-2"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto">
                    {file.type.startsWith('video') ? <Video className="w-8 h-8" /> : <ImageIcon className="w-8 h-8" />}
                  </div>
                  <p className="font-medium text-sm truncate max-w-[200px]">{file.name}</p>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center justify-center gap-1"
                  >
                    <X className="w-3 h-3" /> Remove
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="font-medium text-sm">Drag & drop or click to upload</p>
                  <p className="text-xs text-muted-foreground">Supports JPG, PNG, MP4 (Max 500MB)</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Caption</Label>
              <Input placeholder="Write something exclusive..." className="bg-black/50 border-white/10" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Price ($)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <Input type="number" placeholder="0.00" className="pl-7 bg-black/50 border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Visibility</Label>
                <select className="w-full h-10 rounded-md border border-white/10 bg-black/50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Public</option>
                  <option>Subscribers Only</option>
                  <option>Pay Per View</option>
                </select>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleUpload} 
            disabled={!file || isUploading}
            className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-700 text-white font-bold"
          >
            {isUploading ? "Uploading..." : "Post Content"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
