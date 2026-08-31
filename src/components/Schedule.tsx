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
  const weekDays = autumnDays.filter((day) => day !== 'K-pop');

  const [viewMode, setViewMode] = useState<'all' | 'single'>('single');
  const [selectedDay, setSelectedDay] = useState(autumnDays[0] ?? '');

  const autumnClassesByDay = scheduleData.autumnClassesByDay;

  return (
    <section id="schedule" className="section_primary_default" style={{ scrollMarginTop: '110px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPageElement',
            '@id': 'https://nokiantanssiasema.fi#schedule',
            name: 'Aikataulu',
            description: 'Katso tanssituntien aikataulu',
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
            Selaa syksyn tuntitarjontaa ja aikatauluja.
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
              <p className="paragraph_large">
                {selectedDay === 'K-pop' ? scheduleData.kpopSeasonLabel : scheduleData.autumnSeasonLabel}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center gap-2">
              {autumnDays.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`btn text-xs sm:text-sm lg:text-base py-2 sm:py-3 px-2 sm:px-4 ${
                    day === 'K-pop'
                      ? selectedDay === day
                        ? 'bg-pink-500 text-white shadow-lg transform scale-105 border border-pink-500'
                        : 'bg-pink-50 text-pink-600 border border-pink-300 hover:bg-pink-100'
                      : selectedDay === day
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
                className={`card transition-all duration-300 border-l-4 ${
                  selectedDay === 'K-pop' ? 'border-pink-500' : 'border-accent-primary'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-start sm:items-center">
                  <div className="sm:col-span-1">
                    <div className={`heading_h5 ${selectedDay === 'K-pop' ? 'text-pink-600' : 'text-sage'}`}>{selectedDay}</div>
                    <div className="paragraph_small text-charcoal/60 mt-1">
                      {selectedDay === 'K-pop' ? '12.9., 19.9., 26.9., 3.10. ja 10.10.' : 'Lukujärjestys 2026-2027'}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <h3 className="heading_h5 text-charcoal mb-1">{classItem.class}</h3>
                    <p className={`paragraph_small font-medium mb-1 ${selectedDay === 'K-pop' ? 'text-pink-600' : 'text-accent-primary'}`}>Klo {classItem.time}</p>
                    <p className="paragraph_default text-charcoal/70">
                      Opettaja: <span className="font-medium">{classItem.instructor}</span>
                    </p>
                  </div>
                  <div className="sm:col-span-1 flex flex-row sm:flex-col items-start sm:items-end gap-2">
                    <div className="flex flex-row items-center gap-2 mt-2 sm:mt-0">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium text-white ${selectedDay === 'K-pop' ? 'bg-pink-500' : 'bg-accent-primary'}`}>{classItem.time}</span>
                      <a href="#register" className={`btn btn_small ${selectedDay === 'K-pop' ? 'bg-pink-500 hover:bg-pink-600 text-white' : 'btn_accent_solid'}`}>
                        Ilmoittaudu
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedDay === 'K-pop' && (
            <div className="mt-6 bg-pink-50 border border-pink-300 rounded-xl p-6">
              <h4 className="heading_h5 text-pink-600 mb-3">Hinnat</h4>
              <ul className="space-y-1">
                {scheduleData.kpopPricing.map((item) => (
                  <li key={item.label} className="paragraph_default text-charcoal/80 flex justify-between max-w-xs">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      )}

      <section
        id="ajankohtaista"
        className="max-w-3xl mx-auto my-16 px-4 py-10 rounded-2xl shadow-lg bg-white border border-accent_primary"
        style={{ scrollMarginTop: '110px' }}
      >
        <h2 className="heading_h2 text-accent_primary mb-4 text-center">Ajankohtaista</h2>

        <div className="space-y-4">
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
            <div className="font-bold text-green-700 mb-2">Syksyn tunnit</div>
            <div className="font-semibold text-charcoal mb-2">Kausi alkaa 10.8.2026.</div>
            <p className="text-charcoal/80 text-sm mb-3">Ilmoittautuminen syksyn tunneille on auki.</p>
            <a href="#register" className="text-green-700 underline hover:text-green-600 font-medium">
              Ilmoittaudu syksyn tunneille {'->'}
            </a>
          </div>

          <div className="bg-pink-50 border-l-4 border-pink-500 p-6 rounded">
            <div className="font-bold text-pink-600 mb-2">Tanssimuskari</div>
            <div className="font-semibold text-charcoal mb-2">Tanssimuskari Soivat Askeleet</div>
            <p className="text-charcoal/80 text-sm mb-3">
              Yhteistyössä Nokian Tanssiaseman ja Musiikkikoulu Josette Tuomiston kanssa. Musisoinnin ja tanssin iloa äideille ja vauvoille! Tunneilla on tanssia, lauluja, loruja sekä soittoa. Opettajina Tiia-Maria (tanssi) ja Josette Tuomisto (musiikki). Hinta 180€ (10 krt). Keskiviikkoisin 2.9.-11.11.26.
            </p>
            <a href="#register" className="text-pink-600 underline hover:text-pink-500 font-medium">
              Ilmoittaudu tästä {'->'}
            </a>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded">
            <div className="font-bold text-purple-700 mb-2">K-pop kurssi</div>
            <div className="font-semibold text-charcoal mb-2">
              5 kertaa: 12.9., 19.9., 26.9., 3.10. ja 10.10. Nokian Tanssiasemalla
            </div>
            <p className="text-charcoal/80 text-sm mb-1">
              <span className="font-semibold">Tanssi:</span> klo 12.45-13.45 (8-11v) ja klo 13.45-14.45 (12-15v). Opettajana Marika Kohtamäki.
            </p>
            <p className="text-charcoal/80 text-sm mb-3">
              <span className="font-semibold">Laulu:</span> klo 11.45-12.30 (8-11v) ja klo 12.45-13.30 (12-15v). Musiikkikoulu Josette Tuomisto.
            </p>
            <p className="text-charcoal/80 text-sm mb-3">
              Hinnat: vain tanssi 60€, vain laulu 40€, tanssi ja laulu 90€ (5 kertaa).
            </p>
            <a href="#register" className="text-purple-700 underline hover:text-purple-600 font-medium">
              Ilmoittaudu K-pop-kurssille {'->'}
            </a>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
            <div className="font-bold text-blue-700 mb-2">Harrastustori</div>
            <div className="font-semibold text-charcoal mb-2">Lauantaina 15.8. klo 11.00-15.00, AGCO Power Arena</div>
            <p className="text-charcoal/80 text-sm mb-3">Olemme mukana Harrastustorilla, tervetuloa tutustumaan!</p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded">
            <div className="font-bold text-amber-700 mb-2">Talvimatinea</div>
            <div className="font-semibold text-charcoal mb-2">16.1.2027, Kerhola</div>
            <p className="text-charcoal/80 text-sm mb-3">
              Talvimatinea yhdessä Musiikkikoulu Josette Tuomiston kanssa.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Schedule;