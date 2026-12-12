import Image from "next/image";
import React from "react";

const Menu = () => {
  const menuSections = [
    {
      title: "Dinner Special Menu",
      items: [
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$120",
          img: "menu-img-1.jpg",
        },
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$125",
          img: "menu-img-1.jpg",
        },
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$184",
          img: "menu-img-1.jpg",
        },
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$187",
          img: "menu-img-1.jpg",
        },
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$196",
          img: "menu-img-1.jpg",
        },
        {
          name: "Crispy Chicken Poblano",
          desc: "Beef, chicken, turkey",
          price: "$158",
          img: "menu-img-1.jpg",
        },
      ],
    },
  ];

  return (
    <div className="px-5 py-10">
      <div className="container mx-auto">
        <div className="min-h-screen bg-cream px-4 py-10 md:px-16">
          {menuSections.map((section, idx) => (
            <div key={idx} className="mb-16 text-center">
              <h2 className="mb-10 text-3xl uppercase tracking-[0.14em] text-ink">
                {section.title}
              </h2>
              <div className="grid grid-cols-1 gap-x-14 gap-y-7 lg:grid-cols-2">
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-5 border-b border-crust pb-5"
                  >
                    <div className="flex items-center space-x-4">
                      <Image
                        src={item.img}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="h-20 w-20 rounded-md border border-crust-deep/50 object-cover"
                      />
                      <div className="text-left overflow-hidden">
                        <h4 className="truncate font-display text-lg text-ink lg:whitespace-normal">
                          {item.name}
                        </h4>
                        <p className="truncate text-sm text-ink-soft lg:whitespace-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-display text-xl text-jam">
                        {item.price}
                      </span>
                      <input type="checkbox" className="tick" />
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary mt-8">
                Book a Table
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
