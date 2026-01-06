import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

export interface ReferenceOption {
    value: string;
    label: string;
}

export interface AgencySnapshotReferenceData {
    industries: ReferenceOption[];
    clientTypes: ReferenceOption[];
    icpAttributes: ReferenceOption[];
    serviceCategories: ReferenceOption[];
    services: ReferenceOption[];
    deliveryModels: ReferenceOption[];
    engagementStructures: ReferenceOption[];
    geographicMarkets: ReferenceOption[];
    positioningElements: ReferenceOption[];
    currencies: ReferenceOption[];
    revenueRanges: ReferenceOption[];
    agiRanges: ReferenceOption[];
    profitMargins: ReferenceOption[];
    clientCounts: ReferenceOption[];
    acvRanges: ReferenceOption[];
    clientConcentrations: ReferenceOption[];
    revenueTrends: ReferenceOption[];
    ownerCompStyles: ReferenceOption[];
    cashReserves: ReferenceOption[];
    teamSizes: ReferenceOption[];
    contractorCounts: ReferenceOption[];
    deliverySplits: ReferenceOption[];
    utilizationRanges: ReferenceOption[];
    deliveryModelStructures: ReferenceOption[];
    founderTimeAllocations: ReferenceOption[];
    leadershipRoles: ReferenceOption[];
    locationModels: ReferenceOption[];
    salesMotions: ReferenceOption[];
    pipelineConstraints: ReferenceOption[];
    salesCycles: ReferenceOption[];
    deliveryComplexities: ReferenceOption[];
    toolingMaturities: ReferenceOption[];
    pmSystems: ReferenceOption[];
    financialTrackingMethods: ReferenceOption[];
}

const initialData: AgencySnapshotReferenceData = {
    industries: [],
    clientTypes: [],
    icpAttributes: [],
    serviceCategories: [],
    services: [],
    deliveryModels: [],
    engagementStructures: [],
    geographicMarkets: [],
    positioningElements: [],
    currencies: [],
    revenueRanges: [],
    agiRanges: [],
    profitMargins: [],
    clientCounts: [],
    acvRanges: [],
    clientConcentrations: [],
    revenueTrends: [],
    ownerCompStyles: [],
    cashReserves: [],
    teamSizes: [],
    contractorCounts: [],
    deliverySplits: [],
    utilizationRanges: [],
    deliveryModelStructures: [],
    founderTimeAllocations: [],
    leadershipRoles: [],
    locationModels: [],
    salesMotions: [],
    pipelineConstraints: [],
    salesCycles: [],
    deliveryComplexities: [],
    toolingMaturities: [],
    pmSystems: [],
    financialTrackingMethods: [],
};

export const useSnapshotReferenceData = () => {
    const [data, setData] = useState<AgencySnapshotReferenceData>(initialData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchAllReferences = async () => {
            try {
                setLoading(true);

                // Helper to fetch a single table
                const fetchRef = async (tableName: string) => {
                    const { data, error } = await supabase
                        .from(tableName)
                        .select('option_id, option_label, option_order')
                        .eq('is_active', true)
                        .order('option_order', { ascending: true });

                    if (error) throw error;

                    return (data || []).map((item: any) => ({
                        value: item.option_id,
                        label: item.option_label
                    }));
                };

                const [
                    industries,
                    clientTypes,
                    icpAttributes,
                    serviceCategories,
                    services,
                    deliveryModels,
                    engagementStructures,
                    geographicMarkets,
                    positioningElements,
                    currencies,
                    revenueRanges,
                    agiRanges,
                    profitMargins,
                    clientCounts,
                    acvRanges,
                    clientConcentrations,
                    revenueTrends,
                    ownerCompStyles,
                    cashReserves,
                    teamSizes,
                    contractorCounts,
                    deliverySplits,
                    utilizationRanges,
                    deliveryModelStructures,
                    founderTimeAllocations,
                    leadershipRoles,
                    locationModels,
                    salesMotions,
                    pipelineConstraints,
                    salesCycles,
                    deliveryComplexities,
                    toolingMaturities,
                    pmSystems,
                    financialTrackingMethods
                ] = await Promise.all([
                    fetchRef('vi_industry_ref'),
                    fetchRef('vi_client_type_ref'),
                    fetchRef('vi_icp_attributes_ref'),
                    fetchRef('vi_service_category_ref'),
                    fetchRef('vi_services_ref'),
                    fetchRef('vi_delivery_model_ref'),
                    fetchRef('vi_engagement_structure_ref'),
                    fetchRef('vi_geographic_market_ref'),
                    fetchRef('vi_positioning_elements_ref'),
                    fetchRef('vi_currency_ref'),
                    fetchRef('vi_revenue_range_ref'),
                    fetchRef('vi_agi_range_ref'),
                    fetchRef('vi_profit_margin_range_ref'),
                    fetchRef('vi_client_count_range_ref'),
                    fetchRef('vi_acv_range_ref'),
                    fetchRef('vi_client_concentration_ref'),
                    fetchRef('vi_revenue_trend_ref'),
                    fetchRef('vi_owner_comp_style_ref'),
                    fetchRef('vi_cash_reserve_ref'),
                    fetchRef('vi_team_size_range_ref'),
                    fetchRef('vi_contractor_count_range_ref'),
                    fetchRef('vi_delivery_split_ref'),
                    fetchRef('vi_utilization_range_ref'),
                    fetchRef('vi_delivery_model_structure_ref'),
                    fetchRef('vi_founder_time_allocation_ref'),
                    fetchRef('vi_leadership_roles_ref'),
                    fetchRef('vi_location_model_ref'),
                    fetchRef('vi_sales_motion_ref'),
                    fetchRef('vi_pipeline_constraint_ref'),
                    fetchRef('vi_sales_cycle_ref'),
                    fetchRef('vi_delivery_complexity_ref'),
                    fetchRef('vi_tooling_maturity_ref'),
                    fetchRef('vi_pm_system_ref'),
                    fetchRef('vi_financial_tracking_ref')
                ]);

                setData({
                    industries,
                    clientTypes,
                    icpAttributes,
                    serviceCategories,
                    services,
                    deliveryModels,
                    engagementStructures,
                    geographicMarkets,
                    positioningElements,
                    currencies,
                    revenueRanges,
                    agiRanges,
                    profitMargins,
                    clientCounts,
                    acvRanges,
                    clientConcentrations,
                    revenueTrends,
                    ownerCompStyles,
                    cashReserves,
                    teamSizes,
                    contractorCounts,
                    deliverySplits,
                    utilizationRanges,
                    deliveryModelStructures,
                    founderTimeAllocations,
                    leadershipRoles,
                    locationModels,
                    salesMotions,
                    pipelineConstraints,
                    salesCycles,
                    deliveryComplexities,
                    toolingMaturities,
                    pmSystems,
                    financialTrackingMethods
                });
            } catch (err: any) {
                console.error('Error fetching reference data:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAllReferences();
    }, []);

    return { data, loading, error };
};
