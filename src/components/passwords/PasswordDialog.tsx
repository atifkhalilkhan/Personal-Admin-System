import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createPassword, updatePassword } from '@/db/api';
import type { Password, PasswordCategory } from '@/types/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface PasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  password: Password | null;
  onSuccess: () => void;
}

interface PasswordFormData {
  title: string;
  category: PasswordCategory;
  username: string;
  password: string;
  url: string;
  notes: string;
}

const PASSWORD_CATEGORIES: { value: PasswordCategory; label: string }[] = [
  { value: 'employee_email', label: 'Employee Email' },
  { value: 'hosting', label: 'Hosting' },
  { value: 'domain', label: 'Domain' },
  { value: 'google', label: 'Google' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'other', label: 'Other' },
];

export default function PasswordDialog({
  open,
  onOpenChange,
  password,
  onSuccess,
}: PasswordDialogProps) {
  const { toast } = useToast();
  const form = useForm<PasswordFormData>({
    defaultValues: {
      title: '',
      category: 'other',
      username: '',
      password: '',
      url: '',
      notes: '',
    },
  });

  // Simple encryption (Base64 encode)
  const encryptPassword = (plaintext: string): string => {
    return btoa(plaintext);
  };

  // Simple decryption (Base64 decode)
  const decryptPassword = (encrypted: string): string => {
    try {
      return atob(encrypted);
    } catch {
      return encrypted;
    }
  };

  useEffect(() => {
    if (password) {
      form.reset({
        title: password.title,
        category: password.category,
        username: password.username || '',
        password: decryptPassword(password.encrypted_password),
        url: password.url || '',
        notes: password.notes || '',
      });
    } else {
      form.reset({
        title: '',
        category: 'other',
        username: '',
        password: '',
        url: '',
        notes: '',
      });
    }
  }, [password, form]);

  const onSubmit = async (data: PasswordFormData) => {
    try {
      const encryptedData = {
        title: data.title,
        category: data.category,
        username: data.username,
        encrypted_password: encryptPassword(data.password),
        url: data.url,
        notes: data.notes,
      };

      if (password) {
        await updatePassword(password.id, encryptedData);
        toast({
          title: 'Success',
          description: 'Password updated successfully',
        });
      } else {
        await createPassword(encryptedData);
        toast({
          title: 'Success',
          description: 'Password created successfully',
        });
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Failed to save password:', error);
      toast({
        title: 'Error',
        description: 'Failed to save password',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{password ? 'Edit Password' : 'Add Password'}</DialogTitle>
          <DialogDescription>
            {password ? 'Update password information' : 'Add a new password to your vault'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: 'Title is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Company Email Account" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {PASSWORD_CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username / Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter username or email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              rules={{ required: 'Password is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password *</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Enter password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Additional notes" rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">{password ? 'Update' : 'Create'}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
