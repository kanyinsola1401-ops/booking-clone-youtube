// import { notFound } from "next/navigation";
// import { fetchResults } from "@/lib/fetchResults";
// import { SearchParams } from "next/dist/server/request/search-params";
// import Link from "next/link";
// type Props = {
//     searchParams : SearchParams;
// }

//  export type SearchParams = {
//     url: URL;
//     checkin: string;
//     checkout: string;
//     group_adults: string;
//     group_children:string;
//     no_rooms: string;
// };

// async function SearchPage({searchParams }: Props) {
// if (!searchParams.url) return notFound();

// const results = await fetchResults (SearchParams);
// if (!results) return <div>No results...</div>;
      
// return <section>
//   <div className="mx-auto max-w-7xl p-6  lg:px-8">
// <h1 className="text-4xl font-bold pb-3">Your Trip Results</h1>

// <h2 className="pb-3">
//   Dates of trip:
//   <span className="italic ml-2">
//     {searchParams.checkin} to {searchParams.checkout}
//   </span>
// </h2>
// <hr className="mb-3"/>
// <h3 className="font-semibold text-xl">
//   {results.content.total_listings}
// </h3>
// <div className="space-y-2 mt-5">
//   {results.content.listings.map((item, i) => (
//     <div
//     key={i}
//     className="flex space-y-2 justify-between space-x-4 p-5 border rounded-lg">
//       <img src={item.url} alt="image of property" className="h-44 w-44 rounded-lg"/>
//    <div className="flex flex-1 space-x-5 justify-between">
//     <div>
//       <Link href={item.link}
//       className="font-bold text-blue-500
//       hover:text-blue-600 hover:underline">
//         {item.title}
//       </Link>
//       <p className="text-xs">{item.description}</p>
//     </div>

//     <div className="flex flex-col justify-between">
//       <div className="flex items-start justify-end space-x-2 text-right">
//         <div>
//           <p className="font-bold">{item.rating_word}</p>
//           <p className="text-xs">{item.rating_count}</p>
//           </div>
//           <p className="flex items-center justify-center
//           font-bold text-sm w-10 h-10 text-white bg-blue-900
//           rounded-lg shrink-0">
//             {item.rating || "N/A"}
//           </p>
//       </div>

//       <div className="text-right">
//         <p className="text-xs ">{item.booking_metadata}</p>
//         <p  className="text-2xl font-bold">{item.price}</p>
//       </div>
//     </div>
//    </div>
//     </div>
//   ))}
// </div>
//   </div>
// </section>
  
// }

// export default SearchPage

import { notFound } from "next/navigation";
import { fetchResults } from "@/lib/fetchResults";
import Link from "next/link";

interface SearchPageProps {
  searchParams: Promise<Record<string, string>>;
}

async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const url = params.url;

  if (!url) return notFound();

  try {
    const results = await fetchResults({ url } as any);
    
    if (!results?.content?.listings?.length) {
      return (
        <div className="mx-auto max-w-7xl p-6 text-center">
          <p className="text-lg text-gray-600">No results found. Try adjusting your search criteria.</p>
        </div>
      );
    }

    return (
      <section>
        <div className="mx-auto max-w-7xl p-6 lg:px-8">
          <h1 className="text-4xl font-bold pb-3">Your Trip Results</h1>
          <h2 className="pb-3">
            Dates: <span className="italic ml-2">{params.checkin} to {params.checkout}</span>
          </h2>
          <hr className="mb-3" />
          <h3 className="font-semibold text-xl mb-5">
            {results.content.total_listings} properties found
          </h3>
          
          <div className="space-y-4">
            {results.content.listings.map((item, i) => (
              <PropertyCard key={`${item.title}-${i}`} item={item} />
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Search error:", error);
    return (
      <div className="mx-auto max-w-7xl p-6 text-center">
        <p className="text-lg text-red-600">An error occurred. Please try again.</p>
      </div>
    );
  }
}

function PropertyCard({ item }: { item: any }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-5 border rounded-lg hover:shadow-lg transition-shadow">
      <img 
        src={item.url} 
        alt={item.title} 
        className="h-44 w-44 object-cover rounded-lg flex-shrink-0"
      />
      
      <div className="flex flex-1 justify-between">
        <div className="flex-1">
          <Link 
            href={item.link}
            className="font-bold text-blue-500 hover:text-blue-600 hover:underline"
          >
            {item.title}
          </Link>
          <p className="text-sm text-gray-600 mt-2">{item.description}</p>
        </div>

        <div className="flex flex-col items-end justify-between">
          <RatingBadge 
            rating={item.rating}
            word={item.rating_word}
            count={item.rating_count}
          />
          <PriceInfo 
            price={item.price}
            metadata={item.booking_metadata}
          />
        </div>
      </div>
    </div>
  );
}

function RatingBadge({ rating, word, count }: any) {
  return (
    <div className="flex items-start gap-2 text-right">
      <div>
        <p className="font-bold text-sm">{word}</p>
        <p className="text-xs text-gray-500">{count}</p>
      </div>
      <div className="flex items-center justify-center font-bold text-sm w-10 h-10 text-white bg-blue-900 rounded-lg">
        {rating || "N/A"}
      </div>
    </div>
  );
}

function PriceInfo({ price, metadata }: any) {
  return (
    <div className="text-right">
      <p className="text-xs text-gray-500">{metadata}</p>
      <p className="text-2xl font-bold text-blue-600">{price}</p>
    </div>
  );
}

export default SearchPage;
