import { NewItemModal } from '../NewItemModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function NewItemModalExample() {
  const formContent = (
    <div className="space-y-4" dir="rtl">
      <div className="space-y-2">
        <Label htmlFor="name">نام</Label>
        <Input id="name" placeholder="نام آیتم را وارد کنید" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="code">کد</Label>
        <Input id="code" placeholder="کد آیتم را وارد کنید" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">توضیحات</Label>
        <Textarea id="description" placeholder="توضیحات آیتم را وارد کنید" />
      </div>
      
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline">انصراف</Button>
        <Button>ذخیره</Button>
      </div>
    </div>
  );

  return (
    <NewItemModal
      title="افزودن آیتم جدید"
      description="اطلاعات آیتم جدید را در فرم زیر وارد کنید"
      triggerText="آیتم جدید"
    >
      {formContent}
    </NewItemModal>
  );
}