import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

interface FileUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (file: globalThis.File, category: string) => Promise<void>;
}

const FILE_CATEGORIES = [
  { value: 'marketing', label: 'Marketing' },
  { value: 'branding', label: 'Branding' },
  { value: 'development', label: 'Development' },
  { value: 'icons', label: 'Icons' },
  { value: 'office', label: 'Office' },
  { value: 'general', label: 'General' },
];

const MAX_FILE_SIZE = 1024 * 1024 * 1024; // 1GB

// Sanitize filename to allow only: a-z, A-Z, 0-9, _, -, ., and spaces
const sanitizeFilename = (filename: string): string => {
  const lastDotIndex = filename.lastIndexOf('.');
  const nameWithoutExt = lastDotIndex > 0 ? filename.substring(0, lastDotIndex) : filename;
  const extension = lastDotIndex > 0 ? filename.substring(lastDotIndex) : '';
  
  // Replace invalid characters with underscore, keep only allowed characters
  const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9_\-. ]/g, '_');
  
  // Remove multiple consecutive underscores/spaces and trim
  const cleanedName = sanitizedName
    .replace(/[_\s]+/g, '_')
    .replace(/^[_\s]+|[_\s]+$/g, '');
  
  return cleanedName + extension;
};

export default function FileUploadDialog({
  open,
  onOpenChange,
  onUpload,
}: FileUploadDialogProps) {
  const [file, setFile] = useState<globalThis.File | null>(null);
  const [category, setCategory] = useState('general');
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file size
    if (selectedFile.size > MAX_FILE_SIZE) {
      toast({
        title: 'File Too Large',
        description: 'File size must be less than 1GB',
        variant: 'destructive',
      });
      return;
    }

    // Sanitize filename
    const sanitizedFilename = sanitizeFilename(selectedFile.name);
    
    // Create new File object with sanitized name
    const sanitizedFile = new File([selectedFile], sanitizedFilename, {
      type: selectedFile.type,
      lastModified: selectedFile.lastModified,
    });

    setFile(sanitizedFile);
    
    // Show notification if filename was changed
    if (sanitizedFilename !== selectedFile.name) {
      toast({
        title: 'Filename Sanitized',
        description: `Filename changed to: ${sanitizedFilename}`,
      });
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: 'No File Selected',
        description: 'Please select a file to upload',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    try {
      await onUpload(file, category);
      setFile(null);
      setCategory('general');
      onOpenChange(false);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload File</DialogTitle>
          <DialogDescription>
            Upload a file (max 1GB). Filename will be sanitized to contain only English letters, numbers, spaces, hyphens, underscores, and dots.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FILE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">File</Label>
            <Input
              id="file"
              type="file"
              onChange={handleFileChange}
              disabled={uploading}
            />
            {file && (
              <p className="text-sm text-muted-foreground">
                Selected: {file.name} (
                {file.size >= 1024 * 1024 * 1024
                  ? `${(file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
                  : file.size >= 1024 * 1024
                  ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                  : `${(file.size / 1024).toFixed(2)} KB`}
                )
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={uploading}
            >
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={!file || uploading}>
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
