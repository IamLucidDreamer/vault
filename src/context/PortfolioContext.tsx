"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Asset } from '@/data/assets';

type PortfolioContextType = {
    selectedAssets: Asset[];
    toggleAsset: (asset: Asset) => void;
    removeAsset: (assetId: string) => void;
    MAX_ASSETS: number;
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
    const [selectedAssets, setSelectedAssets] = useState<Asset[]>([]);
    const MAX_ASSETS = 10;

    const toggleAsset = (asset: Asset) => {
        setSelectedAssets((prev) => {
            const exists = prev.find((a) => a.id === asset.id);
            if (exists) {
                return prev.filter((a) => a.id !== asset.id);
            } else {
                if (prev.length >= MAX_ASSETS) {
                    // Optional: Add toast or alert here if needed
                    return prev;
                }
                return [...prev, asset];
            }
        });
    };

    const removeAsset = (assetId: string) => {
        setSelectedAssets((prev) => prev.filter((a) => a.id !== assetId));
    };

    return (
        <PortfolioContext.Provider value={{ selectedAssets, toggleAsset, removeAsset, MAX_ASSETS }}>
            {children}
        </PortfolioContext.Provider>
    );
};

export const usePortfolio = () => {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error('usePortfolio must be used within a PortfolioProvider');
    }
    return context;
};
