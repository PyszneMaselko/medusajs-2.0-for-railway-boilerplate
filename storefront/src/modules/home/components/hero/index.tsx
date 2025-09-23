import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import { Search } from "lucide-react"

const offers = [
  { id: 1, title: "Umowa sprzedaży samochodu", price: "140 zł" },
  { id: 2, title: "Umowa sprzedaży samochodu", price: "140 zł" },
  { id: 3, title: "Umowa sprzedaży samochodu", price: "140 zł" },
  { id: 4, title: "Umowa sprzedaży samochodu", price: "140 zł" },
]

const popular = [
  { id: 1, title: "Umowa najmu okazjonalnego", count: 124 },
  { id: 2, title: "Wezwanie do zapłaty", count: 78 },
  { id: 3, title: "Regulamin sklepu internetowego", count: 62 },
]

const Hero = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
      {/* Lewa strona */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Oferta</h2>

        {/* Search */}
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Wyszukaj"
            className="w-full rounded-lg border px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
        </div>

        {/* Lista ofert */}
        <ul className="border rounded-lg divide-y max-h-64 overflow-y-auto">
          {offers.map((offer) => (
            <li
              key={offer.id}
              className="flex justify-between items-center px-4 py-3 hover:bg-blue-50 cursor-pointer"
            >
              <span>{offer.title}</span>
              <span className="font-medium text-gray-700">{offer.price}</span>
            </li>
          ))}
        </ul>

        {/* Najpopularniejsze */}
        <div className="mt-6">
          <h3 className="text-sm font-medium mb-2">Najpopularniejsze</h3>
          <div className="flex flex-wrap gap-2">
            {popular.map((item) => (
              <span
                key={item.id}
                className="rounded-full border px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                {item.title}{" "}
                <span className="text-gray-500 font-medium">
                  {item.count}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Prawa strona */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Co nas wyróżnia?</h2>
        <p className="font-medium mb-2">Nie sprzedajemy gotowych wzorów</p>
        <p className="text-gray-600 mb-4">
          U nas każda umowa jest przygotowana przez prawnika, na podstawie Twoich wytycznych w formularzu.
        </p>

        <p className="font-medium mb-2">To proste</p>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Wybierz typ umowy</li>
          <li>Odpowiedz na kilka pytań, które usłysz(a)byś u prawnika</li>
          <li>Nasz prawnik przygotowuje dokument i wysyła go do Ciebie w ciągu 1 dnia roboczego</li>
          <li>Masz pewność, że wszystko jest zgodne z prawem i dopasowane do Twojej sytuacji</li>
        </ol>
      </div>
    </section>
  )
}

export default Hero
