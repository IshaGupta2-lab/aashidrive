"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { getFiles } from "@/lib/actions/file.actions";
import { Models } from "node-appwrite";
import Thumbnail from "@/components/Thumbnail";
import FormattedDateTime from "@/components/FormattedDateTime";
import { useDebounce } from "use-debounce";

const Search = () => {
  const [query, setQuery] = useState(""); // Input query
  const [results, setResults] = useState<Models.Document[]>([]); // Search results
  const [open, setOpen] = useState(false); // Controls result dropdown visibility
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("query") || ""; // Query from URL params
  const router = useRouter();
  const path = usePathname();
  const [debouncedQuery] = useDebounce(query, 300); // Debounced query

  // Sync `query` with URL query parameter on load
  useEffect(() => {
    if (searchQuery) {
      setQuery(searchQuery);
    }
  }, [searchQuery]);

  // Fetch files based on the query
  useEffect(() => {
    const fetchFiles = async () => {
      if (debouncedQuery.trim().length === 0) {
        setResults([]);
        setOpen(false);
        router.replace(path); // Clear URL query parameter
        return;
      }

      try {
        const files = await getFiles({ types: [], searchText: debouncedQuery });
        console.log("Fetched Files:", files); // Debug fetched files
        if (files && files.documents) {
          setResults(files.documents);
          setOpen(files.documents.length > 0);
        } else {
          setResults([]);
          setOpen(false);
        }
      } catch (error) {
        console.error("Error fetching files:", error);
        setResults([]);
        setOpen(false);
      }
    };

    fetchFiles();
  }, [debouncedQuery, path, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    router.replace(`${path}?query=${encodeURIComponent(value)}`); // Update URL
  };

  const handleClickItem = (file: Models.Document) => {
    setOpen(false);
    setResults([]);
    router.push(`/${file.type === "video" ? "media" : file.type}s?query=${file.name}`);
  };

  return (
    <div className="search">
      <div className="search-input-wrapper">
        <Image src="/assets/icons/search.svg" alt="Search" width={24} height={24} />
        <Input
          value={query}
          placeholder="Search..."
          className="search-input"
          onChange={handleInputChange} // Update `query` and URL
        />

        {open && (
          <ul className="search-result">
            {results.length > 0 ? (
              results.map((file) => (
                <li
                  key={file.$id}
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-2"
                  onClick={() => handleClickItem(file)}
                >
                  <div className="flex items-center gap-4">
                    <Thumbnail
                      type={file.type}
                      extension={file.extension}
                      url={file.url}
                      className="size-9 min-w-9"
                    />
                    <p className="subtitle-2 line-clamp-1 text-light-100">
                      {file.name || "Unnamed File"} {/* Fallback if name is missing */}
                    </p>
                  </div>
                  <FormattedDateTime
                    date={file.$createdAt}
                    className="caption line-clamp-1 text-light-200"
                  />
                </li>
              ))
            ) : (
              <p className="empty-result p-2">No files found</p>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Search;
