"use client";

import { useState, useMemo } from 'react';
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import AnimatedTopGradient from "@/components/atoms/AnimatedTopGradient";
import { ArrowLeftIcon, XIcon } from "@phosphor-icons/react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useRouter } from 'next/navigation';
import Divider from '@/components/atoms/Divider';
import AllocationCard from '@/components/organisms/AllocationCard';
import AnimatedText from '@/components/atoms/AnimatedText';
import { ProgressBar, ProgressSegment } from '@/components/atoms/ProgressBar';


function AllocationPageContent() {
    const router = useRouter();
    const { selectedAssets, removeAsset } = usePortfolio();
    const [allocations, setAllocations] = useState<Record<string, string>>({});

    const handleBack = () => {
        router.push('/create-portfolio');
    };

    const handleAllocationChange = (id: string, value: string) => {
        if (parseFloat(value) < 0) return;
        if (parseFloat(value) > 100) return;
        setAllocations(prev => ({ ...prev, [id]: value }));
    };

    const totalAllocation = Object.values(allocations).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);

    const minInvestment = useMemo(() => {
        let maxReq = 0;
        selectedAssets.forEach(asset => {
            const alloc = parseFloat(allocations[asset.id] || "0");
            if (alloc > 0) {
                const minForAsset = parseFloat(asset.minInvestment || "0");
                const req = minForAsset / (alloc / 100);
                if (req > maxReq) maxReq = req;
            }
        });
        return Math.ceil(maxReq);
    }, [selectedAssets, allocations]);


    return (
        <AnimatedTopGradient className="px-5 py-8 min-h-screen flex flex-col">
            <header className="relative flex items-center justify-between mb-6">
                <Button variant="icon" aria-label="Back" onClick={handleBack}>
                    <ArrowLeftIcon size={24} />
                </Button>

                <Button variant="icon" aria-label="Close" onClick={handleBack}>
                    <XIcon size={24} />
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
                                    <AllocationCard
                                        asset={asset}
                                        location={parseFloat(allocations[asset.id] || "0")}
                                        onChange={handleAllocationChange}
                                        onRemove={removeAsset}
                                    />
                                    <Divider className='my-5' />
                                </div>
                            ))
                        )}
                        <div className="flex justify-between items-center">
                            <Typography size="sm" color="secondary">
                                Total %:
                            </Typography>
                            <span className={`text-md font-medium ${totalAllocation === 100 ? "text-text-success" : "text-red-500"}`}>
                                <AnimatedText>{totalAllocation}%</AnimatedText>
                            </span>
                        </div>
                    </div>
                    <div className='px-5 py-3 flex items-center justify-between'>
                        <Typography size="sm" color="secondary">
                            Minimum investment required
                        </Typography>
                        <Typography size="md" color="success" weight='medium'>
                            <AnimatedText>${minInvestment.toLocaleString()}</AnimatedText>
                        </Typography>
                    </div>
                </div>
            </main>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-surface-subtle pb-5 z-50">
                <ProgressBar className='rounded-none mb-5'>
                    <ProgressSegment value={40} />
                </ProgressBar>
                <Button
                    className="w-1/2 justify-between float-right mr-10"
                    size="lg"
                    disabled={selectedAssets.length === 0 || totalAllocation !== 100}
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
