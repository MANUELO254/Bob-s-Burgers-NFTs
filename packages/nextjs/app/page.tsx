"use client";

import Image from "next/image";
import Link from "next/link";
import type { NextPage } from "next";
import { useAccount, useContractRead, useContractReads } from "wagmi";
import { useMemo, useState, useEffect } from "react";
import { BugAntIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Address } from "~~/components/scaffold-eth";
import externalContracts from "../contracts/externalContracts"; // Fixed path

const CONTRACT_ADDRESS = externalContracts[11155111]?.BoBBurgersNfts?.address || "";
const ABI = externalContracts[11155111]?.BoBBurgersNfts?.abi || [];

interface NFTMetadata {
  id: number;
  name: string;
  description: string;
  image: string;
  attributes?: Array<{ trait_type: string; value: string }>;
}

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();
  const [nfts, setNfts] = useState<NFTMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [skippedCount, setSkippedCount] = useState(0);

  // Fetch total supply (s_tokenCounter)
  const { data: totalSupplyData } = useContractRead({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: ABI,
    functionName: "s_tokenCounter",
  });
  const totalSupply = totalSupplyData ?? 0n;

  const tokenIds = useMemo(
    () => Array.from({ length: Number(totalSupply) }, (_, i) => i),
    [totalSupply]
  );

  // Fetch owners
  const ownerContracts = useMemo(
    () =>
      connectedAddress && tokenIds.length > 0
        ? tokenIds.map((tokenId) => ({
            address: CONTRACT_ADDRESS as `0x${string}`,
            abi: ABI,
            functionName: "ownerOf",
            args: [BigInt(tokenId)],
          }))
        : [],
    [connectedAddress, tokenIds]
  );

  const { data: ownersData } = useContractReads({
    contracts: ownerContracts,
  });

  const ownedTokenIds = useMemo(() => {
    if (!ownersData || !connectedAddress || ownersData.length === 0) return [];
    return tokenIds.filter((tokenId, index) => ownersData[index]?.result === connectedAddress);
  }, [tokenIds, ownersData, connectedAddress]);

  // Fetch tokenURIs
  const uriContracts = useMemo(
    () =>
      ownedTokenIds.length > 0
        ? ownedTokenIds.map((tokenId) => ({
            address: CONTRACT_ADDRESS as `0x${string}`,
            abi: ABI,
            functionName: "tokenURI",
            args: [BigInt(tokenId)],
          }))
        : [],
    [ownedTokenIds]
  );

  const { data: urisData } = useContractReads({
    contracts: uriContracts,
  });

  // Fetch and parse metadata
  useEffect(() => {
    const fetchMetadata = async () => {
      if (!connectedAddress || !urisData || urisData.length === 0 || urisData.some((d) => !d.result)) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setSkippedCount(0);

      try {
        const nftPromises = urisData.map(async (uriData, index) => {
          try {
            const uri = uriData.result as string;
            if (!uri.startsWith("ipfs://")) return null;

            const path = uri.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
            const response = await fetch(path);

            if (!response.ok) {
              console.warn(`Skipping NFT ${ownedTokenIds[index]}: failed to fetch ${uri}`);
              setSkippedCount((c) => c + 1);
              return null;
            }

            const meta = await response.json();

            let imageUrl = meta.image;
            if (imageUrl?.startsWith("ipfs://")) {
              imageUrl = imageUrl.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
            }

            return {
              id: ownedTokenIds[index],
              name: meta.name || `BOB's Burgers NFT #${ownedTokenIds[index]}`,
              description: meta.description || "",
              image: imageUrl || "/placeholder-nft.png",
              attributes: meta.attributes,
            } as NFTMetadata;
          } catch (err) {
            console.warn(`Error fetching NFT ${ownedTokenIds[index]}:`, err);
            setSkippedCount((c) => c + 1);
            return null;
          }
        });

        const fetchedNfts = await Promise.all(nftPromises);
        setNfts(fetchedNfts.filter((nft): nft is NFTMetadata => nft !== null));
      } catch (error) {
        console.error("Error fetching NFTs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetadata();
  }, [urisData, ownedTokenIds, connectedAddress]);

  if (!connectedAddress) {
    return (
      <div className="flex items-center flex-col grow pt-10">
        <p className="text-center text-xl">Connect your wallet to view your NFTs!</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center flex-col grow pt-10">
        <div className="px-5">
          <h1 className="text-center">
            <span className="block text-2xl mb-2">Welcome to</span>
            <span className="block text-4xl font-bold">Scaffold-ETH 2</span>
            <span className="block text-xl font-bold">(SpeedRunEthereum Challenge: Simple NFT Example extension)</span>
          </h1>
          <div className="flex justify-center items-center space-x-2 flex-col">
            <p className="my-2 font-medium">Connected Address:</p>
            <Address address={connectedAddress} />
          </div>
        </div>

        <div className="flex items-center flex-col flex-grow mt-4">
          <div className="px-5 w-[90%]">
            <h1 className="text-center mb-6">
              <span className="block text-4xl font-bold">Challenge: Simple NFT Example</span>
            </h1>
            <div className="flex flex-col items-center justify-center">
              <Image
                src="/hero.png"
                width="727"
                height="231"
                alt="challenge banner"
                className="rounded-xl border-4 border-primary"
              />
              <div className="max-w-3xl">
                <p className="text-center text-lg mt-8">
                  Create a simple NFT to learn basics of Scaffold-ETH 2. You'll use{" "}
                  <a
                    href="https://hardhat.org/getting-started/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    HardHat
                  </a>{" "}
                  to compile and deploy smart contracts. Then, you'll use a template React app full of important
                  Ethereum components and hooks. Finally, you'll deploy an NFT to a public network to share with
                  friends!
                </p>
                <p className="text-center text-lg">
                  The final deliverable is an app that lets users purchase and transfer NFTs. Deploy your contracts
                  to a testnet then build and upload your app to a public web server. Submit the url on{" "}
                  <a href="https://speedrunethereum.com/" target="_blank" rel="noreferrer" className="underline">
                    SpeedRunEthereum.com
                  </a>{" "}
                  !
                </p>
              </div>
            </div>
          </div>

          {/* New Section: Your NFTs */}
          <div className="px-5 w-[90%] mt-12">
            <h2 className="text-center mb-6 text-3xl font-bold">Your BOB's Burgers NFTs</h2>
            {loading ? (
              <p className="text-center text-lg">Loading your NFTs...</p>
            ) : nfts.length === 0 ? (
              <p className="text-center text-lg">No NFTs owned yet. Mint some on the Debug Contracts tab!</p>
            ) : (
              <>
                {skippedCount > 0 && (
                  <p className="text-center text-sm text-red-500 mb-4">
                    ⚠️ {skippedCount} NFT(s) could not be loaded (broken metadata).
                  </p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {nfts.map((nft) => (
                    <div key={nft.id} className="bg-base-100 rounded-xl p-4 shadow-lg">
                      <Image
                        src={nft.image}
                        width={250}
                        height={250}
                        alt={nft.name}
                        className="rounded-lg object-cover w-full h-48"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder-nft.png";
                        }}
                      />
                      <h3 className="text-xl font-bold mt-2">{nft.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{nft.description}</p>
                      <p className="text-xs mt-2">Token ID: {nft.id}</p>
                      {nft.attributes && (
                        <div className="mt-2">
                          <h4 className="font-semibold text-sm">Attributes:</h4>
                          <ul className="text-xs">
                            {nft.attributes.map((attr, idx) => (
                              <li key={idx}>
                                {attr.trait_type}: {attr.value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className="text-center mt-6">
              <Link href="/debug" className="btn btn-primary">
                Mint More NFTs
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="grow bg-base-300 w-full mt-16 px-8 py-12">
        <div className="flex justify-center items-center gap-12 flex-col md:flex-row">
          <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
            <BugAntIcon className="h-8 w-8 fill-secondary" />
            <p>
              Tinker with your smart contract using the{" "}
              <Link href="/debug" passHref className="link">
                Debug Contracts
              </Link>{" "}
              tab.
            </p>
          </div>
          <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
            <MagnifyingGlassIcon className="h-8 w-8 fill-secondary" />
            <p>
              Explore your local transactions with the{" "}
              <Link href="/blockexplorer" passHref className="link">
                Block Explorer
              </Link>{" "}
              tab.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
