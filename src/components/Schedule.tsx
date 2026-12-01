'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import scheduleData from '../data/schedule.json';

type AutumnClass = {
  time: string;
  class: string;
  instructor: string;
};

const Schedule = () => {
  const autumnDays = Object.keys(scheduleData.autumnClassesByDay);
  const weekDays = autumnDays;

  const [viewMode, setViewMode] = useState<'all' | 'single' | 'kpop'>('single');
  const [selectedDay, setSelectedDay] = useState(autumnDays[0] ?? '');

  const autumnClassesByDay = scheduleData.autumnClassesByDay;

  return (
    <section className="section_primary_default">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPageElement',
            '@id': 'https://nokiantanssiasema.fi#schedule',
            name: 'Aikataulu',
              description: 'Kevään 2027 tanssituntien aikataulut Nokian Tanssiasemalla.',
              url: 'https://nokiantanssiasema.fi#schedule'
          })
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading_h2 mb-6">Tuntitarjonta</h2>
          <p className="paragraph_large">
            Selaa kevään 2027 tuntitarjontaa ja aikatauluja.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap justify-center items-center gap-3">
            <button
              onClick={() => setViewMode('all')}
              className={`btn text-sm sm:text-base py-2 sm:py-3 px-4 ${
                viewMode === 'all' ? 'btn_accent_solid' : 'btn_ghost'
              }`}
            >
              Kaikki viikonpäivät
            </button>
            <button
              onClick={() => setViewMode('single')}
              className={`btn text-sm sm:text-base py-2 sm:py-3 px-4 ${
                viewMode === 'single' ? 'btn_accent_solid' : 'btn_ghost'
              }`}
            >
              Yhden päivän näkymä
            </button>
            <button
              onClick={() => setViewMode('kpop')}
              aria-pressed={viewMode === 'kpop'}
              className={`btn text-sm sm:text-base py-2 sm:py-3 px-4 bg-fuchsia-600 text-white shadow-md hover:bg-fuchsia-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-700 ${
                viewMode === 'kpop' ? 'ring-2 ring-fuchsia-300 ring-offset-2' : ''
              }`}
            >
              K-POP
            </button>
            <a
              href="#ajankohtaista"
              className="btn text-sm sm:text-base py-2 sm:py-3 px-4 btn_ghost"
              style={{ minWidth: '120px', textAlign: 'center' }}
            >
              Ajankohtaista
            </a>
          </div>
        </div>
      </div>

      {viewMode === 'all' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
        >
          <div className="text-center mb-6">
            <p className="paragraph_large">{scheduleData.autumnSeasonLabel}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weekDays.map((day) => (
              <div key={day} className="bg-neutral-primary rounded-xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <h3 className="heading_h5 text_white mb-2 bg-sage/10 py-2 px-4 rounded-lg">{day.toUpperCase()}</h3>
                </div>

                <div className="space-y-3">
                  {(autumnClassesByDay[day as keyof typeof autumnClassesByDay] as AutumnClass[]).map((classItem, index) => (
                    <div
                      key={`${day}-${classItem.time}-${classItem.class}-${index}`}
                      className="bg-white rounded-lg p-4 border-l-4 border-accent-primary shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-sm font-bold text-charcoal">{day}</div>
                        <span className="px-2 py-1 rounded text-xs font-medium text-white bg-accent-primary">{classItem.time}</span>
                      </div>

                      <h4 className="text-sm font-semibold text-charcoal mb-1">{classItem.class}</h4>

                      <p className="text-xs font-medium text-accent-primary mb-1">Klo {classItem.time}</p>

                      <p className="text-xs text-charcoal/70">Opettaja: {classItem.instructor}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {viewMode === 'single' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-6 sm:mb-8"
          >
            <div className="text-center mb-6">
              <p className="paragraph_large">{scheduleData.autumnSeasonLabel}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center gap-2">
              {autumnDays.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`btn text-xs sm:text-sm lg:text-base py-2 sm:py-3 px-2 sm:px-4 ${
                    selectedDay === day
                      ? 'btn_accent_solid shadow-lg transform scale-105'
                      : 'btn_secondary_outlined hover:bg-sage/20'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="grid gap-4 md:gap-6"
          >
            {(autumnClassesByDay[selectedDay as keyof typeof autumnClassesByDay] as AutumnClass[] | undefined)?.map((classItem, index) => (
              <motion.div
                key={`${selectedDay}-${classItem.time}-${classItem.class}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="card transition-all duration-300 border-l-4 border-accent-primary"
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-start sm:items-center">
                  <div className="sm:col-span-1">
                    <div className="heading_h5 text-sage">{selectedDay}</div>
                    <div className="paragraph_small text-charcoal/60 mt-1">Lukujärjestys 2026-2027</div>
                  </div>
                  <div className="sm:col-span-2">
                    <h3 className="heading_h5 text-charcoal mb-1">{classItem.class}</h3>
                    <p className="paragraph_small font-medium mb-1 text-accent-primary">Klo {classItem.time}</p>
                    <p className="paragraph_default text-charcoal/70">
                      Opettaja: <span className="font-medium">{classItem.instructor}</span>
                    </p>
                  </div>
                  <div className="sm:col-span-1 flex flex-row sm:flex-col items-start sm:items-end gap-2">
                    <div className="flex flex-row items-center gap-2 mt-2 sm:mt-0">
                      <span className="px-2 py-1 rounded-md text-xs font-medium text-white bg-accent-primary">{classItem.time}</span>
                      <a href="#register" className="btn btn_small btn_accent_solid">
                        Ilmoittaudu
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {viewMode === 'kpop' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center mb-6">
            <p className="paragraph_large">{scheduleData.kpopSeasonLabel}</p>
            <p className="text-charcoal/70 mt-2">
              {scheduleData.kpopDates.join(', ')}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {scheduleData.kpopClasses.map((kpopClass) => (
              <div key={kpopClass.age} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-accent-primary">
                <h3 className="heading_h5 text-charcoal mb-4">K-POP ({kpopClass.age})</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-pink-50">
                    <div className="font-semibold text-charcoal">K-POP Laulu ({kpopClass.age})</div>
                    <p className="text-accent-primary font-medium">Klo {kpopClass.singing}</p>
                    <p className="text-sm text-charcoal/70">Opettaja: {kpopClass.singingInstructor}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-violet-50">
                    <div className="font-semibold text-charcoal">K-POP Tanssi ({kpopClass.age})</div>
                    <p className="text-accent-primary font-medium">Klo {kpopClass.dance}</p>
                    <p className="text-sm text-charcoal/70">
                      Opettajat: {kpopClass.danceInstructors}
                    </p>
                  </div>
                </div>
                <a href="#register" className="btn btn_accent_solid mt-5">
                  Ilmoittaudu K-POP:iin
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <section
        id="ajankohtaista"
        className="mx-auto my-16 max-w-6xl rounded-2xl border border-stone-200 bg-[#FAF8F5] px-4 py-10 shadow-sm sm:px-6"
        style={{ scrollMarginTop: '110px' }}
      >
        <h2 className="heading_h2 mb-8 text-center text-charcoal">Ajankohtaista</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">16.1.2027</p>
            <h3 id="tanssin-taikaa" className="mb-3 scroll-mt-28 text-xl font-bold text-charcoal">❄️ TANSSIN TAIKAA ❄️</h3>
            <p className="mb-3 font-semibold text-charcoal">
              Tanssin ja musiikin yhteinen juhla Kerholassa klo 13.00 ja 15.30
            </p>
            <p className="mb-4 text-sm text-charcoal/80">
              Tervetuloa nauttimaan Tanssiaseman ja Musiikkikoulu Josetten yhteisestä oppilasnäytöksestä ❤️
            </p>
            <details className="mb-4 text-sm text-charcoal/80">
              <summary className="cursor-pointer font-semibold text-accent-primary underline underline-offset-2">
                Lue lisää lipuista ja esiintyvistä ryhmistä
              </summary>
              <div className="space-y-3 pt-3">
                <ul className="list-disc space-y-1 pl-5">
                  <li>Lipunmyynti alkaa maanantaina 7.12.2026.</li>
                  <li>Lippuja myydään tanssituntien aikana Tanssiasemalla.</li>
                  <li>Maksu MobilePaylla tai käteisellä; mieluiten tasaraha, kiitos 🫶🏻</li>
                  <li>Lipun hinta on 12 €. Alle 3-vuotiaat pääsevät maksutta.</li>
                </ul>
                <p>
                  Huomio: Tanssiaseman lastentanssi, alkeisbaletti, breikin alkeet ja aikuisryhmät eivät esiinny näytöksessä.
                </p>
              </div>
            </details>
          </article>

          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">11.1.2027</p>
            <h3 className="mb-3 text-xl font-bold text-charcoal">Kevätkausi alkaa</h3>
            <p className="mb-4 text-sm text-charcoal/80">Kevätkauden tunnit alkavat maanantaina 11.1.2027.</p>
            <a href="#register" className="mt-auto inline-flex w-full items-center justify-between rounded-xl bg-[#9a642f] px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#805126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805126]">
              <span>Katso tuntitarjonta ja ilmoittaudu</span>
              <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">Uusi tunti · tiistaisin</p>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-xl font-bold text-charcoal">Showtanssi aikuiset edistyneet</h3>
              <span className="rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-bold text-accent-primary">Uusi</span>
            </div>
            <p className="mb-1 font-semibold text-charcoal">Klo 18.45–19.45</p>
            <p className="mb-4 text-sm text-charcoal/80">Opettajana Karita Suova.</p>
            <a href="#register" className="mt-auto inline-flex w-full items-center justify-between rounded-xl bg-[#9a642f] px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#805126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805126]">
              <span>Ilmoittaudu Karitan tunnille</span>
              <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">13.1.–10.2.2027</p>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-xl font-bold text-charcoal">Heels aikuiset</h3>
              <span className="rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-bold text-accent-primary">Kurssi</span>
            </div>
            <p className="mb-1 font-semibold text-charcoal">5 kerran kurssi · klo 19.15–20.15</p>
            <p className="mb-4 text-sm text-charcoal/80">Kurssin hinta 65 €.</p>
            <a href="#register" className="mt-auto inline-flex w-full items-center justify-between rounded-xl bg-[#9a642f] px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#805126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805126]">
              <span>Ilmoittaudu Heels-kurssille</span>
              <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">6.2., 13.2., 20.2., 27.2. ja 13.3.2027</p>
            <h3 className="mb-3 text-xl font-bold text-charcoal">K-POP · 8–11 v ja 12–15 v</h3>
            <p className="mb-4 text-sm text-charcoal/80">
              Laulu ja tanssi kahdelle ikäryhmälle. Laulu 100 €, tanssi 65 € tai molemmat 140 €.
            </p>
            <a href="#register" className="mt-auto inline-flex w-full items-center justify-between rounded-xl bg-[#9a642f] px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#805126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805126]">
              <span>Katso aikataulu ja ilmoittaudu</span>
              <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">23.5.2027</p>
            <h3 className="mb-3 text-xl font-bold text-charcoal">Kevätnäytös</h3>
            <p className="font-semibold text-charcoal">Pirkkala-sali</p>
            <p className="mb-4 text-sm text-charcoal/80">Urheilutie 7, Pirkkala</p>
          </article>
        </div>
      </section>
    </section>
  );
};

export default Schedule;