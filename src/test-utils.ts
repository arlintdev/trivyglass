import { render } from '@testing-library/svelte';
import { mockFetchResponse } from '../vitest-setup-client';
import type { ClusterInfo, ClusterData } from './lib/kubeUtil';
import { vi } from 'vitest';
import type { SvelteComponent } from 'svelte';

// Mock data for clusters
export const mockClusters: ClusterInfo[] = [
	{ name: 'local', isLocal: true },
	{ name: 'test-cluster-1', createdAt: '2025-01-01T00:00:00.000Z' },
	{ name: 'test-cluster-2', createdAt: '2025-01-02T00:00:00.000Z' }
];

// Mock data for cluster data
export const mockClusterData: ClusterData = {
	name: 'test-cluster-1',
	encryptedData: 'encrypted-data',
	iv: 'initialization-vector',
	createdAt: '2025-01-01T00:00:00.000Z'
};

// Mock API responses
export function mockClusterListResponse(): void {
	global.fetch = vi.fn().mockResolvedValue(
		mockFetchResponse({
			clusters: mockClusters,
			currentCluster: 'local'
		})
	);
}

export function mockClusterSaveResponse(): void {
	global.fetch = vi.fn().mockResolvedValue(
		mockFetchResponse({
			success: true,
			contexts: ['test-context-1', 'test-context-2']
		})
	);
}

export function mockClusterSwitchResponse(): void {
	global.fetch = vi.fn().mockResolvedValue(
		mockFetchResponse({
			success: true
		})
	);
}

export function mockClusterDeleteResponse(): void {
	global.fetch = vi.fn().mockResolvedValue(
		mockFetchResponse({
			success: true
		})
	);
}

export function mockApiError(status = 500, message = 'Server error'): void {
	global.fetch = vi.fn().mockResolvedValue(mockFetchResponse({ message }, status));
}

// Helper to render components with common props
export function renderComponent<Props extends Record<string, unknown>>(
	component: new (...args: unknown[]) => SvelteComponent,
	props?: Props
) {
	return render(component, { props });
}

// Mock for $app/state if needed
vi.mock('$app/state', () => {
	return {
		page: { url: new URL('http://localhost/') },
		navigating: { current: null },
		updated: { current: false }
	};
});
