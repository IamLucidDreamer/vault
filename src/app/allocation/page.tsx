"use client";

import React, { useState } from 'react';
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import AnimatedTopGradient from "@/components/atoms/AnimatedTopGradient";
import InputField from "@/components/atoms/InputField";
import { X, CaretLeft, ArrowLeftIcon, TrashIcon } from "@phosphor-icons/react";
import { usePortfolio, PortfolioProvider } from "@/context/PortfolioContext";
import { useRouter } from 'next/navigation';
import { Asset } from "@/data/assets";
import Divider from '@/components/atoms/Divider';

// Component to handle individual allocation input logic
const AllocationItem = ({ asset, onChange }: { asset: Asset, onChange: (id: string, value: string) => void }) => {
    return (
        <div className="flex items-center justify-between gap-3">
            <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                    <Typography size="lg" weight="medium" color="success">
                        {asset.name}
                    </Typography>
                    <Typography size="md" color="secondary">
                        {asset.instrument}
                    </Typography>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <InputField
                    type="number"
                    placeholder="0"
                    endIcon={<span className="text-text-secondary">%</span>}
                    onChange={(e) => onChange(asset.id, e.target.value)}
                    min={0}
                    max={100}
                    className="w-24 max-w-24"
                    style={{
                        borderRadius: "8px",
                    }}
                />
                <TrashIcon size={20} color="#262C2F" />
            </div>
        </div>
    )
}

function AllocationPageContent() {
    const router = useRouter();
    const { selectedAssets } = usePortfolio();
    const [allocations, setAllocations] = useState<Record<string, string>>({});

    const handleBack = () => {
        router.push('/create-portfolio');
    };

    const handleAllocationChange = (id: string, value: string) => {
        setAllocations(prev => ({ ...prev, [id]: value }));
    };

    // Calculate total allocation just for display/validation if we wanted it (optional for this scope)
    const totalAllocation = Object.values(allocations).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);

    return (
        <AnimatedTopGradient className="px-5 py-8 min-h-screen flex flex-col">
            <header className="relative flex items-center justify-between mb-6">
                <Button variant="icon" aria-label="Back" onClick={handleBack}>
                    <ArrowLeftIcon size={24} />
                </Button>

                <Button variant="icon" aria-label="Close" onClick={handleBack}>
                    <X size={24} />
                </Button>
            </header>

            <main className="flex-1 flex flex-col">
                <Typography size="xl" weight="medium" color="primary" className="mb-8">
                    Your Allocation
                </Typography>

                <div className='rounded-xl bg-[#ededed]'>
                    <div className="space-y-3 bg-surface-primary p-5 rounded-xl">
                        {selectedAssets.length === 0 ? (
                            <div className="py-10 text-center flex flex-col gap-2">
                                <Typography color="secondary">No assets selected.</Typography>
                                <Button variant="text" onClick={handleBack} className="mt-2 text-brand-primary">
                                    Go back to select assets
                                </Button>
                            </div>
                        ) : (
                            selectedAssets.map(asset => (
                                <div key={asset.id}>
                                    <AllocationItem
                                        asset={asset}
                                        onChange={handleAllocationChange}
                                    />
                                    <Divider className='my-5' />
                                </div>
                            ))
                        )}
                        <div className="flex justify-between items-center">
                            <Typography size="sm" color="secondary">
                                Total %:
                            </Typography>
                            <Typography size="md" color="success" weight='medium'>
                                {totalAllocation}%
                            </Typography>
                        </div>
                    </div>
                    <div className='p-3 flex items-center justify-between'>
                        <Typography size="sm" color="secondary">
                            Minimum investment required
                        </Typography>
                        <Typography size="md" color="success" weight='medium'>
                            {totalAllocation}%
                        </Typography>
                    </div>
                </div>
            </main>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white via-white to-transparent pt-10">
                <Button
                    className="w-full"
                    size="lg"
                    disabled={selectedAssets.length === 0}
                >
                    Continue
                </Button>
            </div>
        </AnimatedTopGradient>
    );
}

export default function AllocationPage() {
    return (
        <AllocationPageContent />
    );
}
