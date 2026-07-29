import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Steam Wallet 100 THB",
    price: 100,
    image: "🎮",
    popular: true,
  },
  {
    id: 2,
    name: "Google Play Card",
    price: 150,
    image: "📱",
    popular: false,
  },
  {
    id: 3,
    name: "Game Item Package",
    price: 299,
    image: "🔥",
    popular: true,
  },
  {
    id: 4,
    name: "Mobile Topup",
    price: 50,
    image: "💳",
    popular: false,
  },
];

export default function ProductList() {
  return (
    <section className="px-3 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between">
          <div>
            <h2
              className="
                text-2xl
                font-semibold
              "
            >
              สินค้าแนะนำ
            </h2>

            <p
              className="
                mt-2
                text-sm
                text-muted-foreground
              "
            >
              สินค้ายอดนิยมจาก FiwShop
            </p>
          </div>
        </div>

        <div
          className="
            mt-8
            grid
            gap-5
            sm:grid-cols-2
            lg:grid-cols-4

            animate-in
            fade-in
            slide-in-from-bottom-4
            duration-700
          "
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="
              group
              overflow-hidden
              rounded-2xl
              border
              bg-background

              transition-all
              duration-300

              hover:-translate-y-2
              hover:border-primary/50
              hover:shadow-xl
  "
            >
              {/* Image */}

              <div
                className="
                  relative
                  flex
                  h-48
                  items-center
                  justify-center
                  bg-muted
                  text-7xl
                  transition-transform
                  duration-300
                  group-hover:scale-105
                "
              >
                {product.popular && (
                  <span
                    className="
                      absolute
                      left-3
                      top-3
                      rounded-full
                      bg-primary
                      px-3
                      py-1
                      text-xs
                      text-primary-foreground
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  >
                    🔥 ขายดี
                  </span>
                )}

                {product.image}
              </div>

              {/* Content */}

              <div className="p-5">
                <h3
                  className="
                    font-semibold
                  "
                >
                  {product.name}
                </h3>

                <div
                  className="
                    mt-3
                    flex
                    items-center
                    gap-1
                    text-sm
                  "
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="
                        h-4
                        w-4
                        fill-current
                        text-yellow-500
                      "
                    />
                  ))}
                </div>

                <p
                  className="
                    mt-3
                    text-lg
                    font-bold
                  "
                >
                  ฿{product.price}
                </p>

                <Button
                  className="
                    mt-4
                    w-full
                    transition-transform
                    duration-300
                    hover:scale-105
                  "
                >
                  ซื้อทันที
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
