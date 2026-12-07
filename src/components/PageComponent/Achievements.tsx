"use client"
import React from "react"
import { GoMortarBoard, GoTrophy } from "react-icons/go"
import { LuArrowRight } from "react-icons/lu"
import SectionTitle from "../SectionTitle"
import { achievements, education } from "@/data/portfolio"

const Achievements = () => {
  return (
    <section className="flex flex-col gap-7">
      <div id="achievements" className="flex flex-col scroll-mt-12">
        <SectionTitle
          index="05"
          title="Achievements"
          count={achievements.length}
        />

        <div className="flex flex-col">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="group border-b border-dashed border-black/15 dark:border-white/15 border-l-[3px] border-l-transparent hover:border-l-zinc-900 dark:hover:border-l-white hover:bg-zinc-100/70 dark:hover:bg-white/[0.03] py-4 px-3.5 transition-all duration-150 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <GoTrophy className="size-3.5 shrink-0" />
                  <span>{item.subtitle}</span>
                </span>
                {item.year && <span className="shrink-0">{item.year}</span>}
              </div>

              <div className="flex items-center gap-1.5">
                <h2 className="text-base md:text-[17px] font-bold tracking-tight text-zinc-900 dark:text-white">
                  {item.title}
                </h2>
                <LuArrowRight className="size-4 text-zinc-500 dark:text-zinc-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shrink-0" />
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-300 transition-colors duration-150 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div id="education" className="flex flex-col scroll-mt-12">
        <SectionTitle
          index="06"
          title="Education"
          count={education.length}
        />

        <div className="flex flex-col">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="group border-b border-dashed border-black/15 dark:border-white/15 border-l-[3px] border-l-transparent hover:border-l-zinc-900 dark:hover:border-l-white hover:bg-zinc-100/70 dark:hover:bg-white/[0.03] py-4 px-3.5 transition-all duration-150 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <GoMortarBoard className="size-3.5 shrink-0" />
                  <span>{edu.location}</span>
                </span>
                <span className="shrink-0">{edu.period}</span>
              </div>

              <h2 className="text-base md:text-[17px] font-bold tracking-tight text-zinc-900 dark:text-white">
                {edu.institution}
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-300 transition-colors duration-150">
                {edu.degree}
                {edu.score && edu.score !== "ISC & ICSE"
                  ? ` · ${edu.score}`
                  : ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
