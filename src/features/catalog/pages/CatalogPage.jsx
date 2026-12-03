import CatalogHero from "../components/CatalogHero";

function CatalogPage() {
  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8">
      <CatalogHero onSearch={(value) => console.log(value)} />
    </div>
  );
}

export default CatalogPage;