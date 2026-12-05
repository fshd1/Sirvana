import { LuFileText, LuType } from "react-icons/lu";

import ProfilePanel from "../../profile/ProfilePanel";
import Input from "../../ui/Input";

import { POST_LIMITS } from "../../../constants/postForm";

function PostBasicInformation({ form, updateField }) {
  const isLft = form.type === "lft";

  return (
    <ProfilePanel title="اطلاعات اصلی آگهی" icon={LuFileText}>
      <div className="flex flex-col gap-5">
        <Input
          id="title"
          name="title"
          label="عنوان آگهی"
          icon={LuType}
          value={form.title}
          maxLength={POST_LIMITS.title}
          required
          onChange={(event) => updateField("title", event.target.value)}
          placeholder={
            isLft
              ? "مثلاً بازیکن Mid به دنبال تیم"
              : "مثلاً جذب بازیکن Carry برای تیم"
          }
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="description" className="text-sm font-medium">
            توضیحات آگهی
          </label>

          <textarea
            id="description"
            name="description"
            rows={7}
            required
            value={form.description}
            maxLength={POST_LIMITS.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder={
              isLft
                ? "درباره تجربه، سبک بازی و تیم مورد نظرتان توضیح دهید..."
                : "درباره تیم، برنامه تمرین و بازیکن مورد نیاز توضیح دهید..."
            }
            className="w-full resize-y rounded-xl
            border border-border bg-surface-elevated/60
            p-4 text-sm leading-8 outline-none
            transition-colors focus:border-primary
            focus-visible:outline-none"
          />

          <div
            className="flex flex-wrap
          justify-between gap-2 text-xs text-muted"
          >
            <span>توضیحات دقیق، شانس همکاری را افزایش می‌دهد.</span>

            <span dir="ltr">
              {form.description.length} / {POST_LIMITS.description}
            </span>
          </div>
        </div>
      </div>
    </ProfilePanel>
  );
}

export default PostBasicInformation;
