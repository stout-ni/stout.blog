import { Check, ChevronDown, Edit, User2, X } from "lucide-react";

import DesignAwardIcon from "@/core/components/icons/design-award.svg";
import IfAwardIcon from "@/core/components/icons/if-award.svg";
import SuggestionIcon from "@/core/components/icons/keystone-suggestion.svg";
import { cn } from "@/lib/utils";

const Keystone = () => (
  <div className="group relative size-full bg-[#d7f2f0] text-[#121415]">
    <div aria-hidden="true" className="relative z-0 size-full">
      <div
        className={cn(
          "absolute inset-s-0 inset-bs-0 aspect-square w-full origin-top-right -translate-x-1/4 -translate-y-1/2 rounded-full bg-[#e8fbf9]",
          "transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12",
        )}
      />
      <div
        className={cn(
          "absolute inset-e-0 inset-be-0 aspect-square w-5/6 origin-bottom-left translate-x-1/4 translate-y-1/4 rounded-full bg-[#e8fbf9]",
          "transition-transform duration-500 group-hover:scale-75 group-hover:-rotate-12",
        )}
      />
    </div>

    <div
      aria-hidden="true"
      className="absolute inset-0 m-auto flex h-fit w-5/6 flex-col gap-y-2 pbe-8 transition-transform duration-500 group-hover:scale-110"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#E9EBFF] text-[#8078F6]">
          <User2 className="size-3" />
        </span>
        <span
          className={cn(
            "rounded-full border border-[#D3D4D5] bg-white px-3 py-0.5 text-xs font-medium text-[#6D6E70]",
            "transition-colors duration-500 group-hover:border-[#009995] group-hover:bg-[#E8FBF9] group-hover:text-[#017976]",
          )}
        >
          Recommended
        </span>
        <div className="inline-flex items-center gap-x-2">
          <span
            className={cn(
              "relative size-5 rounded-sm border-2 border-[#D3D4D5] bg-white text-white",
              "transition-colors duration-500 group-hover:border-[#009995] group-hover:bg-[#009995]",
            )}
          >
            <Check
              className={cn(
                "absolute inset-0 m-auto size-4 origin-bottom-left scale-0",
                "transition-transform duration-500 group-hover:scale-100",
              )}
            />
          </span>
          <span className="text-sm">TikTok</span>
        </div>
        <span className="rounded-sm bg-[#E9EBFF] px-1.5 py-0.5 text-xs font-medium text-[#665CD6]">New</span>
        <div className="flex items-center gap-x-2">
          <div
            className={cn(
              "relative size-5 rounded-full border-2 border-[#D3D4D5] bg-white",
              "transition-colors duration-500 group-hover:border-[#009995] group-hover:bg-[#009995]",
            )}
          >
            <div
              className={cn(
                "absolute inset-0 m-auto size-2 scale-200 rounded-full bg-white",
                "transition-transform duration-500 group-hover:scale-100",
              )}
            />
          </div>
          <span className="text-sm">TikTok</span>
        </div>
        <div
          className={cn(
            "relative h-5 w-9 rounded-full bg-[#D3D4D5]",
            "transition-colors duration-500 group-hover:bg-[#009995]",
          )}
        >
          <div
            className={cn(
              "absolute inset-y-0 inset-s-0.5 my-auto size-4 rounded-full bg-white",
              "transition-transform delay-100 duration-500 group-hover:translate-x-full",
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-x-2 rounded-sm bg-white p-1 ring ring-[#D3D4D5]">
        <div className="flex flex-1 items-center gap-x-1">
          <div className="flex items-center gap-x-1 rounded-xs bg-[#ECECED] px-2 py-1 text-[#6D6E70]">
            <span className="text-sm font-medium">United States</span>
            <X className="size-3" />
          </div>
          <div className="flex items-center gap-x-1 rounded-xs bg-[#ECECED] px-2 py-1 text-[#6D6E70]">
            <span className="text-sm font-medium">Canada</span>
            <X className="size-3" />
          </div>
        </div>
        <ChevronDown className="size-4" />
      </div>

      <div className="flex gap-x-4 rounded-sm border-s-2 border-[#8078F6] bg-[#F8F8F9] p-4">
        <SuggestionIcon className="size-4 shrink-0" />
        <div className="flex flex-col gap-y-2">
          <span className="text-sm font-medium">Suggestion</span>
          <span className="text-xs">To get sufficient delivery, we suggest a minimal bid setting above 20.</span>
          <span className="text-xs text-[#017976]">See details</span>
        </div>
        <X className="size-4 shrink-0" />
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECECED]">
        <div
          className={cn(
            "h-full w-full -translate-x-11/12 rounded-full bg-[#009995]",
            "transition-transform duration-500 group-hover:-translate-x-1/12",
          )}
        />
      </div>

      <div className="flex items-center gap-x-2">
        <button type="button" tabIndex={-1} className="rounded-sm bg-[#009995] px-4 py-2 text-sm text-white">
          Create ad
        </button>
        <button type="button" tabIndex={-1} className="rounded-sm bg-[#F8F8F9] px-4 py-2 text-sm ring ring-[#87898B]">
          Logs
        </button>
        <button type="button" tabIndex={-1} className="rounded-sm bg-[#404142] p-2 text-white">
          <Edit className="size-5 p-0.5" />
        </button>
      </div>
    </div>

    <a
      aria-label="iF Design Award — Keystone Design System"
      className="pointer-events-auto absolute inset-e-8 inset-bs-8 size-12 overflow-hidden"
      href="https://ifdesign.com/en/winner-ranking/project/keystone-design-system/702971"
      target="_blank"
      rel="noopener noreferrer"
    >
      <IfAwardIcon className="size-full" />
      <DesignAwardIcon
        className={cn("absolute inset-0 size-full translate-y-full", "duration-500 group-hover:translate-y-0")}
      />
    </a>
  </div>
);

export default Keystone;
