"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { ContactSidebarContent, ContactTabPanel } from "@/types/content";

interface ContactSidebarSectionProps {
  content: ContactSidebarContent;
}

export function ContactSidebarSection({ content }: ContactSidebarSectionProps) {
  const [activeTab, setActiveTab] = useState<ContactTabPanel["id"]>(
    content.tabs[0]?.id ?? "reservations"
  );
  const [underline, setUnderline] = useState({ left: 0, width: 0, ready: false });
  const tabRefs = useRef<Partial<Record<ContactTabPanel["id"], HTMLButtonElement | null>>>({});

  const currentTabId = content.tabs.some((t) => t.id === activeTab)
    ? activeTab
    : (content.tabs[0]?.id ?? "reservations");

  const updateUnderline = useCallback(() => {
    const el = tabRefs.current[currentTabId];
    if (el) {
      setUnderline({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [currentTabId]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    document.fonts?.ready.then(updateUnderline).catch(() => {});
    return () => window.removeEventListener("resize", updateUnderline);
  }, [updateUnderline]);

  function selectTab(tabId: ContactTabPanel["id"]) {
    setActiveTab(tabId);
    tabRefs.current[tabId]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (index + 1) % content.tabs.length
        : (index - 1 + content.tabs.length) % content.tabs.length;
    const nextTab = content.tabs[nextIdx];
    if (nextTab) {
      selectTab(nextTab.id);
      tabRefs.current[nextTab.id]?.focus();
    }
  }

  return (
    <aside className="flex w-full lg:w-[400px] xl:w-[480px] shrink-0 flex-col gap-space-40">
      <div className="flex flex-col gap-space-16">
        <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
          {content.eyebrow}
        </p>
        <CmsHeading
          as={content.headingTag}
          defaultAs="h2"
          className="font-primary font-light text-[32px] leading-[37px] lg:text-h2 text-ink-primary"
        >
          {content.heading}
        </CmsHeading>
      </div>

      <div className="flex flex-col gap-space-40 lg:gap-[44px]">
        <div className="flex items-start lg:items-center gap-space-24">
          <div className="flex size-[63px] shrink-0 items-center justify-center border border-[#b0b0b0] bg-surface-page">
            <MapPinIcon className="size-6 text-ink-primary" />
          </div>
          <div className="flex flex-col gap-space-8">
            <h3 className="font-primary font-normal text-[20px] leading-[26px] lg:text-h5 text-ink-primary">
              {content.office.title}
            </h3>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-body-md text-ink-secondary">
              {content.office.addressLines.map((line, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && (
                    <>
                      <span className="lg:hidden"> </span>
                      <br className="hidden lg:inline" />
                    </>
                  )}
                  {line}
                </Fragment>
              ))}
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="h-px w-full bg-stroke-subtle" />

        <div
          role="tablist"
          aria-label="Contact departments"
          className="relative flex w-full border-b border-stroke-subtle overflow-x-auto no-scrollbar"
        >
          {content.tabs.map((tab, idx) => {
            const isActive = tab.id === currentTabId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`contact-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`contact-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative shrink-0 whitespace-nowrap h-[48px] px-space-16 py-space-12 font-secondary font-normal text-[16px] leading-[24px] lg:text-nav transition-colors duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stroke-action-primary ${
                  isActive ? "text-ink-primary" : "text-ink-primary/80"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${underline.left}px, 0, 0)`,
              width: underline.width,
              opacity: underline.ready ? 1 : 0,
            }}
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-stroke-action-primary transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]"
          />
        </div>

        <div className="flex flex-col">
          {content.tabs.map((tab) => {
            const isActive = tab.id === currentTabId;
            return (
              <div
                key={tab.id}
                id={`contact-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`contact-tab-${tab.id}`}
                aria-hidden={!isActive}
                className={`grid transition-[grid-template-rows,opacity,transform] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100 translate-y-0"
                    : "grid-rows-[0fr] opacity-0 translate-y-1 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-[28px] lg:gap-space-40">
                    {tab.channels.map((channel) => (
                      <div key={channel.id} className="flex items-center gap-space-24">
                        <div
                          className={`flex shrink-0 items-center justify-center border border-[#b0b0b0] bg-surface-page ${
                            channel.type === "phone" ? "size-space-64" : "size-[63px]"
                          }`}
                        >
                          {channel.type === "phone" ? (
                            <PhoneIcon className="size-6 text-black" />
                          ) : (
                            <MailIcon className="size-6 text-black" />
                          )}
                        </div>
                        <div className="flex flex-col gap-space-8">
                          <h3 className="font-primary font-normal text-[20px] leading-[26px] lg:text-h5 text-ink-primary">
                            {channel.title}
                          </h3>
                          <a
                            href={channel.href}
                            tabIndex={isActive ? 0 : -1}
                            className="font-secondary font-normal text-[16px] leading-[26px] lg:text-body-md text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-none focus-visible:underline"
                          >
                            {channel.value}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
