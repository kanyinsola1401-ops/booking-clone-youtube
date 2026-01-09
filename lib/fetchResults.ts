
// import { SearchParams } from "next/dist/server/request/search-params";
// import { Result } from "./typing";

// export async function fetchResults(searchParams: SearchParams) {
  
//   const username = process.env.OXYLABS_USERNAME;
//   const password = process.env.OXYLABS_PASSWORD;

//     const url = new URL (searchParams.url);
//   Object.keys(searchParams).forEach((key) => {
//     if (key === "url" || key === "location") return;

//     const value = searchParams [key as keyof SearchParams];

//     if (typeof value ==="string") {
//       url.searchParams.append(key, value)
//     }
//   });
//   console.log("scraping url >>>", url.href);

//   const body = {
//     source: "universal",
//     url: url.href,
//     parse: true,
//     render: "html",

//     parsing_instructions:{
//       listings: {
//         _fns:[
//     {
//       _fn: "xpath",
//       _args:["//div[@data-testid='property-card-container']"],
//     },
//   ],
//   items: {
//     title:{
//        _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//div[@data-testid='title']/text()"],
//     },
//   ],
//     },
   
//  description: {
//        _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//h4[contains(@class, 'abf093bdfe e8f7c070a7')]/text()"],
//     },
//   ],
//     },
//    booking_metadata:{
//         _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//div[contains(@class, 'c5ca594cb1')]/div[contains(@class, 'abf093bdfe f45d8e4c32')}text()"],
//     },
//   ],
//    },
// link:{
//      _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//a[contains(@class, 'a78ca197d0')]/@href"],
//     },
//   ],
// },
// price:{
//      _fns:[
//     {
//       _fn: "xpath_one",
//       _args:['.//span[contains(@class, "f6431b446c fbfd7c1165 e84eb96b1f")]/text()',],
       
//     },
//   ],
// },
// url: {
//     _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//img/@src"],
       
//     },
//   ],
// },
// rating_word:{
//  _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//div[@class='a3b8729ab1 e6208ee469 cb2cbb3ccb']/text()",],
       
//     },
//   ],
// },
// rating:{
//    _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//div[@class='a3b8729ab1 d86cee9b25']/text()",],
       
//     },
//   ],
// },
// rating_count:{
//    _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//div[@class='abf093bfe f45d8e4c32 d935416c47']/text()",],
       
//     },
//   ],
// }
//   }
//   }
//       },
// total_listings:{
//   _fns:[
//     {
//       _fn: "xpath_one",
//       _args:[".//h1/text()"],
//     },
//   ],
// },
//     };

//     const response = await fetch("https://realtime.oxylabs.io/v1/queries", {
//       method: "POST",
//       body: JSON.stringify(body),
//       next: {
//         revalidate: 60 * 60 * 24,  //cache for 1 hour
//       },
//       headers:{
//         "Content-Type": "application/json",
//         Authorization: "Basic" + Buffer.from(`${username}:${password}`).toString("base64"),
//       },
//     }).then((response) =>response.json())
//     .then((data) => {
//       if(data.results.length === 0) return;
//       const result: Result = data.results[0]
    
//     return result;
//     })
//         .catch((err) => console.log(err));
// return response;
//   }

import { Result } from "./typing";

export interface FetchResultsParams {
  url: string;
  checkin?: string;
  checkout?: string;
  group_adults?: string;
  group_children?: string;
  no_rooms?: string;
}

const OXYLABS_API_URL = "https://realtime.oxylabs.io/v1/queries";

export async function fetchResults(params: FetchResultsParams): Promise<Result | null> {
  try {
    const username = process.env.OXYLABS_USERNAME;
    const password = process.env.OXYLABS_PASSWORD;

    if (!username || !password) {
      throw new Error("Missing Oxylabs credentials in environment variables");
    }

    const url = new URL(params.url);
    
    // Append remaining search parameters
    const paramKeys = Object.keys(params) as Array<keyof FetchResultsParams>;
    paramKeys.forEach((key) => {
      if (key === "url") return;
      const value = params[key];
      if (typeof value === "string") {
        url.searchParams.append(key, value);
      }
    });

    const body = buildParsingBody(url.href);

    const response = await fetch(OXYLABS_API_URL, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`,
      },
      next: {
        revalidate: 60 * 60 * 24, // Cache for 24 hours
      },
    });

    if (!response.ok) {
      throw new Error(`Oxylabs API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      console.warn("No results from Oxylabs API");
      return null;
    }

    return validateResult(data.results[0]);
  } catch (error) {
    console.error("Fetch results error:", error);
    throw error;
  }
}

function buildParsingBody(url: string) {
  return {
    source: "universal",
    url,
    parse: true,
    render: "html",
    parsing_instructions: {
      listings: {
        _fns: [
          {
            _fn: "xpath",
            _args: ["//div[@data-testid='property-card-container']"],
          },
        ],
        items: {
          title: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//div[@data-testid='title']/text()"],
              },
            ],
          },
          description: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//h4[contains(@class, 'abf093bdfe e8f7c070a7')]/text()"],
              },
            ],
          },
          booking_metadata: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//div[contains(@class, 'c5ca594cb1')]/div[contains(@class, 'abf093bdfe f45d8e4c32')]/text()"],
              },
            ],
          },
          link: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//a[contains(@class, 'a78ca197d0')]/@href"],
              },
            ],
          },
          price: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//span[contains(@class, 'f6431b446c fbfd7c1165 e84eb96b1f')]/text()"],
              },
            ],
          },
          url: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//img/@src"],
              },
            ],
          },
          rating_word: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//div[@class='a3b8729ab1 e6208ee469 cb2cbb3ccb']/text()"],
              },
            ],
          },
          rating: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//div[@class='a3b8729ab1 d86cee9b25']/text()"],
              },
            ],
          },
          rating_count: {
            _fns: [
              {
                _fn: "xpath_one",
                _args: [".//div[@class='abf093bfe f45d8e4c32 d935416c47']/text()"],
              },
            ],
          },
        },
      },
      total_listings: {
        _fns: [
          {
            _fn: "xpath_one",
            _args: [".//h1/text()"],
          },
        ],
      },
    },
  };
}

function validateResult(result: unknown): Result {
  if (!result.content?.listings || !Array.isArray(result.content.listings)) {
    throw new Error("Invalid result structure from API");
  }

  return {
    content: {
      listings: result.content.listings,
      total_listings: result.content.total_listings || "0",
    },
  };
}