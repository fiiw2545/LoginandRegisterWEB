import { Gamepad2, CreditCard, Smartphone, Flame } from "lucide-react";

const categories = [
  {
    name: "Game",
    description: "เกมและไอเทม",
    icon: Gamepad2,
  },
  {
    name: "Gift Card",
    description: "บัตรเติมเงิน",
    icon: CreditCard,
  },
  {
    name: "Mobile",
    description: "บริการมือถือ",
    icon: Smartphone,
  },
  {
    name: "Popular",
    description: "สินค้าขายดี",
    icon: Flame,
  },
];

export default function CategoryList() {
  return (
    <section className="px-3 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2
            className="
              text-2xl
              font-semibold
            "
          >
            หมวดหมู่ยอดนิยม
          </h2>

          <p
            className="
              mt-2
              text-sm
              text-muted-foreground
            "
          >
            เลือกสินค้าที่คุณสนใจจากหมวดหมู่ต่างๆ
          </p>
        </div>

        <div
          className="
          mt-8
          grid
          gap-4
          grid-cols-2
          md:grid-cols-4
          "
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.name}
                className="
                  group
                  rounded-2xl
                  border
                  bg-background
                  p-6
                  text-center
                  transition-all
                  hover:-translate-y-1
                  duration-300
                  hover:border-primary/50
                  hover:shadow-lg
                "
              >
                <div
                  className="
                    mx-auto
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-full
                    bg-muted
                    transition
                    duration-300
                    group-hover:scale-110
                  "
                >
                  <Icon
                    className="
                      h-7
                      w-7
                    "
                  />
                </div>

                <h3
                  className="
                    mt-4
                    font-semibold
                  "
                >
                  {category.name}
                </h3>

                <p
                  className="
                    mt-1
                    text-sm
                    text-muted-foreground
                  "
                >
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
