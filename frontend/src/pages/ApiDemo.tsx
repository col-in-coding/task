import { useState } from 'react';
import { useItemsList, useCreateItem, useDeleteItem, useUpdateItem } from '../hooks/useApi';
import { ErrorMessage, Loading } from '../components';

export function ApiDemo() {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const { data, isLoading, error, refetch } = useItemsList({ page: 1, limit: 10 });
  const createItem = useCreateItem();
  const updateItem = useUpdateItem(editingId || '');
  const deleteItem = useDeleteItem();

  const handleCreate = () => {
    if (!newName.trim()) return;
    createItem.mutate({ name: newName.trim() }, {
      onSuccess: () => setNewName(''),
    });
  };

  const handleUpdate = () => {
    if (!editName.trim() || !editingId) return;
    updateItem.mutate(
      { name: editName.trim() },
      { onSuccess: () => setEditingId(null) }
    );
  };

  const handleDelete = (id: string) => {
    deleteItem.mutate(id);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1>API Demo - CRUD Operations</h1>

      {error && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load'}
          onDismiss={() => refetch()}
        />
      )}

      {/* Create Form */}
      <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2>Create Item</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            placeholder="Enter item name"
            style={{ flex: 1, padding: '0.5rem' }}
          />
          <button
            onClick={handleCreate}
            disabled={createItem.isPending || !newName.trim()}
            style={{ padding: '0.5rem 1rem', cursor: !newName.trim() ? 'not-allowed' : 'pointer', opacity: !newName.trim() ? 0.5 : 1 }}
          >
            {createItem.isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
        {createItem.isError && (
          <p style={{ color: 'red', marginTop: '0.5rem' }}>
            {createItem.error instanceof Error ? createItem.error.message : 'Create failed'}
          </p>
        )}
      </div>

      {/* Items List */}
      <div>
        <h2>Items List</h2>
        {isLoading && <Loading />}
        {data && Array.isArray(data) && (
          <p style={{ fontSize: '0.9rem', color: '#666' }}>
            Total: {data.length} items
          </p>
        )}
        {!data || !Array.isArray(data) || data.length === 0 ? (
          <p style={{ color: '#999' }}>No items yet</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>ID</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(data) && data.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem', fontSize: '0.85rem', color: '#999' }}>
                    {item.id.slice(0, 16)}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        style={{ padding: '0.3rem', width: '200px' }}
                      />
                    ) : (
                      item.name
                    )}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    {editingId === item.id ? (
                      <>
                        <button
                          onClick={() => handleUpdate()}
                          disabled={updateItem.isPending || !editName.trim()}
                          style={{ marginRight: '0.5rem', padding: '0.3rem 0.6rem', opacity: !editName.trim() ? 0.5 : 1, cursor: !editName.trim() ? 'not-allowed' : 'pointer' }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          style={{ marginRight: '0.5rem', padding: '0.3rem 0.6rem' }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(item.id);
                            setEditName(item.name);
                          }}
                          style={{ marginRight: '0.5rem', padding: '0.3rem 0.6rem' }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          disabled={deleteItem.isPending}
                          style={{ padding: '0.3rem 0.6rem', background: '#ff4444', color: 'white', border: 'none', borderRadius: '4px' }}
                        >
                          {deleteItem.isPending ? 'Deleting...' : 'Delete'}
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
