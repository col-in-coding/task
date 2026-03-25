import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ItemsService } from '../api/generated';
import type { CreateItemRequest, UpdateItemRequest } from '../api/generated';

/**
 * GET /items – paginated list
 */
export function useItemsList(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ['items', params],
    queryFn: () => ItemsService.listItems(params?.page, params?.limit),
  });
}

/**
 * GET /items/:id – single item
 */
export function useItem(id: string | null) {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => ItemsService.getItemById(id!),
    enabled: !!id,
  });
}

/**
 * POST /items – create item
 */
export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateItemRequest) => ItemsService.createItem(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['items'] }),
  });
}

/**
 * PATCH /items/:id – update item
 */
export function useUpdateItem(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateItemRequest) => ItemsService.updateItem(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
      queryClient.invalidateQueries({ queryKey: ['items', id] });
    },
  });
}

/**
 * DELETE /items/:id – delete item
 */
export function useDeleteItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ItemsService.deleteItem(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['items'] }),
  });
}
