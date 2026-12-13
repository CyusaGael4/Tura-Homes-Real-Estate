import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import FilterHub from '../components/FilterHub'
import PropertyCard from '../components/PropertyCard'
import { PageTransition, Reveal } from '../components/motion'
import { filterProperties, useProperties } from '../context/PropertiesContext'
import usePageMeta from '../hooks/usePageMeta'

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { properties, loading } = useProperties()

  const category = searchParams.get('category') || ''
  const type = searchParams.get('type') || ''
  const location = searchParams.get('location') || ''

  usePageMeta({
    title: 'Properties in Kigali | Houses, Apartments & Land',
    description:
      'Browse verified Tura Homes listings across Kigali, including houses, apartments, villas, commercial spaces and land.',
    path: '/properties',
  })

  const applyFilters = ({ category: nextCategory, type: nextType, location: nextLocation }) => {
    const next = new URLSearchParams()
    if (nextCategory) next.set('category', nextCategory)
    if (nextType) next.set('type', nextType)
    if (nextLocation) next.set('location', nextLocation)
    setSearchParams(next, { replace: false })
  }

  const results = useMemo(
    () => filterProperties(properties, { category, type, location }),
    [properties, category, type, location],
  )

  const hasFilters = Boolean(category || type || location)

  return (
    <PageTransition>
      <section className="border-b border-mist-200 bg-mist-50">
        <div className="container-x py-10">
          <Reveal>
            <p className="label-caps">Property feed</p>
            <h1 className="mt-3 max-w-2xl font-display text-[36px] font-semibold leading-tight sm:text-[46px] text-balance">
              Find a space that fits your life in Kigali
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-body break-words text-balance">
              Search every live listing across Kigali’s neighbourhoods. Buy, rent, sell or invest
              with fully documented properties.
            </p>
          </Reveal>

          {/* Live filter bar reuses the Home page's search component. */}
          <Reveal delay={0.15} className="relative z-50 mt-9">
            <FilterHub
              initial={{ category, type, location }}
              onSubmit={applyFilters}
            />
          </Reveal>
        </div>
      </section>

      <section className="container-x py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-navy-900">
            <motion.span
              key={results.length}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-block"
            >
              {loading ? 'Loading listings…' : `${results.length} ${results.length === 1 ? 'property' : 'properties'}`}
            </motion.span>
            {hasFilters && !loading && (
              <span className="font-medium text-body-light"> matching your filters</span>
            )}
          </p>

          {hasFilters && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setSearchParams({})}
              className="inline-flex items-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-navy-900 tap-target"
            >
              Clear all filters
            </motion.button>
          )}
        </div>



        {/* Loading, empty and populated states cross-fade instead of snapping. */}
        <AnimatePresence mode="wait" initial={false}>
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
              aria-label="Loading properties"
            >
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-[430px] animate-pulse rounded-3xl bg-mist-100" aria-hidden="true" />
              ))}
            </motion.div>
          )}

          {!loading && results.length === 0 && properties.length > 0 && (
            <motion.div
              key="empty-filters"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center rounded-3xl border border-dashed border-mist-200 bg-mist-50 px-8 py-20 text-center"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-navy-700 card-shadow tap-target">
                <SearchX size={24} />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold">No properties match those filters</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-body break-words text-center">
                Try widening your search, clear the location or switch the category to see more of
                our Kigali portfolio.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="mt-7 rounded-full border border-navy-900 bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy-900 tap-target"
              >
                Browse all properties
              </button>
            </motion.div>
          )}

          {!loading && properties.length === 0 && results.length === 0 && (
            <motion.div
              key="empty-database"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center rounded-3xl border border-dashed border-mist-200 bg-mist-50 px-8 py-20 text-center"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-navy-700 card-shadow tap-target">
                <SearchX size={24} />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold">No properties yet</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-body break-words text-center">
                There are no listings at the moment. Check back soon or contact our team to add
                your property.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy-900 tap-target"
              >
                Contact us
              </Link>
            </motion.div>
          )}

          {!loading && results.length > 0 && (
            <motion.div
              key="results"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ layout: { type: 'spring', stiffness: 260, damping: 32 } }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {/* popLayout lets removed cards animate out while the rest reflow. */}
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((property, index) => (
                  <PropertyCard key={property.id} property={property} index={index} data-property-id={property.id} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageTransition>
  )
}
