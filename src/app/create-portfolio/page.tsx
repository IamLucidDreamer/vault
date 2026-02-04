"use client";
import { useEffect, useState, useMemo } from 'react';
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import AnimatedTopGradient from "@/components/atoms/AnimatedTopGradient";
import FundCard from "@/components/organisms/FundCard";
import InputField from "@/components/atoms/InputField";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { Asset, AssetCategory, InstrumentType, fetchAssets } from "@/data/assets";
import { usePortfolio } from "@/context/PortfolioContext";
import { useRouter } from 'next/navigation';
import BottomButtonBar from '@/components/organisms/BottomButtonBar';
import { AnimatePresence } from "framer-motion";
import Filter from '@/components/organisms/Filter';

function PortfolioPageContent() {
    const router = useRouter();
    const { selectedAssets, toggleAsset, MAX_ASSETS } = usePortfolio();

    // Data State
    const [allAssets, setAllAssets] = useState<Asset[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Filter State
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<AssetCategory | null>(null);
    const [selectedInstruments, setSelectedInstruments] = useState<InstrumentType[]>([]);

    // Fetch Data
    useEffect(() => {
        setIsLoading(true);
        fetchAssets().then(data => {
            setAllAssets(data);
            setIsLoading(false);
        });
    }, []);


    const filteredAssets = useMemo(() => {
        return allAssets.filter(asset => {
            // Category Match
            if (selectedCategory && asset.category !== selectedCategory) return false;

            // Instrument Match (if any selected)
            if (selectedInstruments.length > 0 && !selectedInstruments.includes(asset.instrument)) {
                return false;
            }

            // Search Match
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                return (
                    asset.name.toLowerCase().includes(q) ||
                    asset.ticker.toLowerCase().includes(q)
                );
            }

            return true;
        });
    }, [allAssets, selectedCategory, selectedInstruments, searchQuery]);

    const isMaxSelected = selectedAssets.length >= MAX_ASSETS;

    const handleCrossClick = () => {
        router.push("/")
    };

    return (
        <AnimatedTopGradient className="px-5 py-8 min-h-screen flex flex-col">
            <header className="relative shrink-0">
                <div className="flex items-center justify-end mb-6">
                    <Button variant="icon" aria-label="Close" onClick={handleCrossClick}>
                        <XIcon size={24} />
                    </Button>
                </div>
                <Typography as="h1" size="xl" weight="medium">
                    Create a portfolio of up to {MAX_ASSETS} funds
                </Typography>

                {/* Search */}
                <div className="mt-8">
                    <InputField
                        placeholder="Search by name"
                        endIcon={<MagnifyingGlassIcon size={20} />}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Filters */}
                <Filter
                    selectedCategory={selectedCategory}
                    selectedInstruments={selectedInstruments}
                    setSelectedCategory={setSelectedCategory}
                    setSelectedInstruments={setSelectedInstruments}
                />

            </header>

            {/* Fund list */}
            <main className="flex-1 flex flex-col">
                <div className="flex items-baseline justify-between mb-4">
                    <Typography size="md" weight="medium">
                        Funds
                        <Typography as="span" size="md" color="secondary">
                            ({filteredAssets.length})
                        </Typography>
                    </Typography>
                </div>

                <div className="space-y-3 pb-24">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-10">
                            <Typography color="secondary">Loading assets...</Typography>
                        </div>
                    ) : filteredAssets.length > 0 ? (
                        filteredAssets.map((asset) => (
                            <FundCard
                                key={asset.id}
                                asset={asset}
                                isSelected={selectedAssets.some(a => a.id === asset.id)}
                                onToggle={toggleAsset}
                                disabled={isMaxSelected && !selectedAssets.some(a => a.id === asset.id)}
                            />
                        ))
                    ) : (
                        <div className="py-10 text-center">
                            <Typography color="secondary">No funds found matching your criteria.</Typography>
                        </div>
                    )}
                </div>
            </main>

            {/* Sticky Bottom Bar */}
            <AnimatePresence>
                {selectedAssets.length > 0 && (
                    <BottomButtonBar selectedAssets={selectedAssets} />
                )}
            </AnimatePresence>
        </AnimatedTopGradient>
    );
}

export default function PortfolioPage() {
    return (
        <PortfolioPageContent />
    );
}
