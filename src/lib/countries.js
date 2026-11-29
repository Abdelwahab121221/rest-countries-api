const API_BASE_URL = "https://api.restcountries.com/countries/v5";
const PAGE_SIZE = 100;
const MAX_PAGES = 5;
const LIST_FIELDS =
  "names.common,codes.alpha_3,flag.url_png,flag.url_svg,flag.description,population,region,capitals";
const DETAIL_FIELDS = `${LIST_FIELDS},names.official,names.native,subregion,tlds,currencies,languages,borders`;
const CACHE_OPTIONS = {
  cache: "force-cache",
  next: { revalidate: 3600, tags: ["countries"] },
};

function normalizeCountry(country) {
  const currencies = Object.fromEntries(
    (country.currencies || [])
      .filter((currency) => currency.code)
      .map((currency) => [
        currency.code,
        { name: currency.name, symbol: currency.symbol },
      ])
  );
  const languages = Object.fromEntries(
    (country.languages || [])
      .filter((language) => language.iso639_3 || language.bcp47)
      .map((language) => [
        language.iso639_3 || language.bcp47,
        language.name,
      ])
  );

  return {
    name: {
      common: country.names.common,
      official: country.names.official,
      nativeName: country.names.native || {},
    },
    cca3: country.codes.alpha_3,
    flags: {
      png: country.flag.url_png,
      svg: country.flag.url_svg,
      alt: country.flag.description,
    },
    population: country.population,
    region: country.region,
    subregion: country.subregion,
    capital: (country.capitals || []).map((capital) => capital.name),
    tld: country.tlds || [],
    currencies,
    languages,
    borders: country.borders || [],
  };
}

async function fetchPage(path) {
  const token = process.env.REST_COUNTRIES_API_TOKEN;
  if (!token) {
    throw new Error("REST_COUNTRIES_API_TOKEN is not configured on the server");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...CACHE_OPTIONS,
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = await response.json();

  if (!response.ok) {
    const message = payload?.errors?.[0]?.message;
    throw new Error(message || `REST Countries API returned ${response.status}`);
  }

  const objects = payload?.data?.objects;
  if (!Array.isArray(objects)) {
    throw new Error("REST Countries API returned an invalid country list");
  }

  return { objects, meta: payload.data.meta };
}

function makeListPath(offset) {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    offset: String(offset),
    response_fields: LIST_FIELDS,
  });
  return `?${params}`;
}

export async function getCountries() {
  const firstPage = await fetchPage(makeListPath(0));
  const total = firstPage.meta?.total;

  if (!Number.isInteger(total) || total < firstPage.objects.length) {
    throw new Error("REST Countries API returned invalid pagination metadata");
  }

  const pageCount = Math.ceil(total / PAGE_SIZE);
  if (pageCount > MAX_PAGES) {
    throw new Error("Country list exceeded the supported page limit");
  }

  const remainingPages = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, index) =>
      fetchPage(makeListPath((index + 1) * PAGE_SIZE))
    )
  );

  return [firstPage, ...remainingPages]
    .flatMap((page) => page.objects)
    .map(normalizeCountry);
}

export async function getCountry(identifier) {
  const trimmedIdentifier = identifier.trim();
  if (!trimmedIdentifier || trimmedIdentifier.length > 100) {
    return null;
  }

  const property = /^[a-zA-Z]{3}$/.test(trimmedIdentifier)
    ? "codes.alpha_3"
    : "names.common";
  const params = new URLSearchParams({ response_fields: DETAIL_FIELDS });
  const path = `/${property}/${encodeURIComponent(trimmedIdentifier)}?${params}`;
  const result = await fetchPage(path);

  return result.objects[0] ? normalizeCountry(result.objects[0]) : null;
}
