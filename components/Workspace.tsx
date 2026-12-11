
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

interface SavedCompany {
  id: string;
  company_id: string;
  company_name: string;
  company_data: any;
  created_at: string;
}

interface SavedIdea {
  id: string;
  title: string;
  content: any;
  created_at: string;
}

export const Workspace: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [savedCompanies, setSavedCompanies] = useState<SavedCompany[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'companies' | 'ideas'>('companies');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingIdea, setEditingIdea] = useState<SavedIdea | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  const fetchWorkspace = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const [companiesResult, ideasResult] = await Promise.all([
        supabase
          .from('saved_companies')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false }),

        supabase
          .from('ideas')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
      ]);

      if (companiesResult.error) throw companiesResult.error;
      if (ideasResult.error) throw ideasResult.error;

      setSavedCompanies(companiesResult.data || []);
      setSavedIdeas(ideasResult.data || []);
    } catch (err: any) {
      console.error('Workspace loading error:', err);
      setError(err.message || 'Unable to load your workspace.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspace();
  }, [user?.id]);

  const handleRemoveCompany = async (company: SavedCompany) => {
    const confirmed = window.confirm(
      `Remove ${company.company_name} from your saved companies?`
    );

    if (!confirmed) return;

    setDeletingId(company.id);

    try {
      const { error } = await supabase
        .from('saved_companies')
        .delete()
        .eq('id', company.id)
        .eq('user_id', user?.id);

      if (error) throw error;

      setSavedCompanies(previous =>
        previous.filter(item => item.id !== company.id)
      );
    } catch (err: any) {
      alert(err.message || 'Unable to remove this company.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditIdea = (idea: SavedIdea) => {
  const content =
    typeof idea.content === 'object' && idea.content !== null
      ? idea.content
      : {};

  setEditingIdea(idea);
  setEditTitle(idea.title || '');
  setEditDescription(content.description || '');
};

const handleUpdateIdea = async () => {
  if (!editingIdea || !user) return;

  if (!editTitle.trim() || !editDescription.trim()) {
    alert('Please enter both startup name and problem description.');
    return;
  }

  setSavingEdit(true);

  try {
    const updatedContent = {
      ...(typeof editingIdea.content === 'object' && editingIdea.content !== null
        ? editingIdea.content
        : {}),
      description: editDescription.trim()
    };

    const { error } = await supabase
      .from('ideas')
      .update({
        title: editTitle.trim(),
        content: updatedContent
      })
      .eq('id', editingIdea.id)
      .eq('user_id', user.id);

    if (error) throw error;

    setSavedIdeas(previous =>
      previous.map(idea =>
        idea.id === editingIdea.id
          ? {
              ...idea,
              title: editTitle.trim(),
              content: updatedContent
            }
          : idea
      )
    );

    setEditingIdea(null);
    alert('Startup idea updated successfully.');
  } catch (err: any) {
    alert(err.message || 'Unable to update this startup idea.');
  } finally {
    setSavingEdit(false);
  }
};

const handleDeleteIdea = async (idea: SavedIdea) => {
  const confirmed = window.confirm(
    `Permanently delete "${idea.title}"? This cannot be undone.`
  );

  if (!confirmed || !user) return;

  setDeletingId(idea.id);

  try {
    const { error } = await supabase
      .from('ideas')
      .delete()
      .eq('id', idea.id)
      .eq('user_id', user.id);

    if (error) throw error;

    setSavedIdeas(previous =>
      previous.filter(item => item.id !== idea.id)
    );
  } catch (err: any) {
    alert(err.message || 'Unable to delete this startup idea.');
  } finally {
    setDeletingId(null);
  }
};

  const getIdeaPreview = (content: any): string => {
    if (!content) return 'No description available.';

    if (typeof content === 'string') {
      return content.length > 180
        ? content.substring(0, 180) + '...'
        : content;
    }

    if (typeof content === 'object') {
      const description =
        content.description ||
        content.summary ||
        content.executiveSummary ||
        content.problem ||
        content.solution;

      if (typeof description === 'string') {
        return description.length > 180
          ? description.substring(0, 180) + '...'
          : description;
      }

      return 'Your saved startup plan is available in your workspace.';
    }

    return 'No description available.';
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-taupe-800 text-lg">Loading your workspace...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8 pb-12">

      {/* Header */}
      <div className="border-b border-earth-300 pb-6">
        <h1 className="text-4xl font-serif text-taupe-900">
          My Workspace
        </h1>
        <p className="text-taupe-800 mt-2">
          Your saved companies and startup ideas, all in one place.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-taupe-900 text-earth-100 p-7 rounded-2xl shadow-sm">
          <p className="text-sm text-earth-300 uppercase tracking-wider">
            Saved Companies
          </p>
          <h2 className="text-4xl font-serif mt-3">
            {savedCompanies.length}
          </h2>
          <p className="text-sm text-earth-300 mt-2">
            Companies bookmarked for research
          </p>
        </div>

        <div className="bg-earth-500 p-7 rounded-2xl shadow-sm border border-earth-300">
          <p className="text-sm text-taupe-700 uppercase tracking-wider">
            Saved Startup Ideas
          </p>
          <h2 className="text-4xl font-serif text-taupe-900 mt-3">
            {savedIdeas.length}
          </h2>
          <p className="text-sm text-taupe-700 mt-2">
            Your saved business plans
          </p>
        </div>

      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 border-b border-earth-300 pb-4">

        <button
          onClick={() => setActiveTab('companies')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
            activeTab === 'companies'
              ? 'bg-taupe-900 text-white shadow-md'
              : 'bg-earth-400 text-taupe-900 hover:bg-earth-500'
          }`}
        >
          Saved Companies ({savedCompanies.length})
        </button>

        <button
          onClick={() => setActiveTab('ideas')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
            activeTab === 'ideas'
              ? 'bg-taupe-900 text-white shadow-md'
              : 'bg-earth-400 text-taupe-900 hover:bg-earth-500'
          }`}
        >
          Saved Ideas ({savedIdeas.length})
        </button>

      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
          {error}
          <button
            onClick={fetchWorkspace}
            className="ml-3 underline font-semibold"
          >
            Try again
          </button>
        </div>
      )}

      {/* Saved Companies */}
      {activeTab === 'companies' && (
        <section>
          {savedCompanies.length === 0 ? (
            <div className="bg-earth-500 border border-earth-300 rounded-2xl p-12 text-center">
              <h3 className="text-2xl font-serif text-taupe-900 mb-3">
                No saved companies yet
              </h3>
              <p className="text-taupe-700 mb-6">
                Explore company profiles and bookmark the companies you want to study.
              </p>
              <button
                onClick={() => navigate('/companies')}
                className="bg-taupe-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black transition-colors"
              >
                Explore Companies
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {savedCompanies.map(company => (
                <div
                  key={company.id}
                  className="bg-earth-500 border border-earth-300 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="flex justify-between items-start gap-3 mb-5">
                    <div className="w-12 h-12 bg-taupe-900 text-earth-100 rounded-xl flex items-center justify-center font-serif font-bold text-xl">
                      {company.company_name?.charAt(0) || 'C'}
                    </div>

                    <span className="text-xs bg-earth-200 text-taupe-800 px-3 py-1 rounded-full">
                      Saved
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-taupe-900 mb-2">
                    {company.company_name}
                  </h3>

                  <p className="text-xs text-taupe-600 mb-5">
                    Saved on{' '}
                    {new Date(company.created_at).toLocaleDateString()}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        navigate(`/companies/${company.company_id}`)
                      }
                      className="flex-1 bg-taupe-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-black transition-colors"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => handleRemoveCompany(company)}
                      disabled={deletingId === company.id}
                      className="px-4 py-3 rounded-xl text-sm font-semibold border border-red-300 text-red-700 hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                      {deletingId === company.id ? 'Removing...' : 'Remove'}
                    </button>
                  </div>
                </div>
              ))}

            </div>
          )}
        </section>
      )}

      {/* Saved Ideas */}
      {activeTab === 'ideas' && (
        <section>
          {savedIdeas.length === 0 ? (
            <div className="bg-earth-500 border border-earth-300 rounded-2xl p-12 text-center">
              <h3 className="text-2xl font-serif text-taupe-900 mb-3">
                No saved startup ideas yet
              </h3>
              <p className="text-taupe-700 mb-6">
                Create and save a startup plan to see it here.
              </p>
              <button
                onClick={() => navigate('/builder')}
                className="bg-taupe-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black transition-colors"
              >
                Create Startup Idea
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {savedIdeas.map(idea => (
                <div
                  key={idea.id}
                  className="bg-earth-500 border border-earth-300 rounded-2xl p-7 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex justify-between items-start gap-3 mb-4">
                    <h3 className="text-xl font-serif font-bold text-taupe-900">
                      {idea.title || 'Untitled Startup Idea'}
                    </h3>

                    <span className="text-xs bg-earth-200 text-taupe-800 px-3 py-1 rounded-full whitespace-nowrap">
                      Saved
                    </span>
                  </div>

                  <p className="text-sm text-taupe-700 leading-relaxed mb-5">
                    {getIdeaPreview(idea.content)}
                  </p>

                  <p className="text-xs text-taupe-600">
                    Saved on {new Date(idea.created_at).toLocaleDateString()}
                  </p>
                  <div className="flex gap-3 mt-5">
                  <button
                   onClick={() => handleEditIdea(idea)}
                   className="flex-1 bg-taupe-900 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-black"
                   >
                   Edit
                   </button>

                    <button
                    onClick={() => handleDeleteIdea(idea)}
                    disabled={deletingId === idea.id}
                   className="flex-1 border border-red-300 text-red-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-50 disabled:opacity-50"
                   >
                   {deletingId === idea.id ? 'Deleting...' : 'Delete'}
                   </button>
                   </div>
                    </div>
              ))}

                   </div>
          )}
        </section>
      )}

      {editingIdea && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-earth-100 rounded-2xl p-6 w-full max-w-lg shadow-xl">
            <h2 className="text-2xl font-serif font-bold text-taupe-900 mb-5">
              Edit Startup Idea
            </h2>

            <label className="block text-sm font-semibold text-taupe-900 mb-2">
              Startup Name
            </label>
            <input
              value={editTitle}
              onChange={e => setEditTitle(e.target.value)}
              className="w-full p-3 rounded-xl border border-earth-400 bg-white mb-4"
            />

            <label className="block text-sm font-semibold text-taupe-900 mb-2">
              Problem Description
            </label>
            <textarea
              value={editDescription}
              onChange={e => setEditDescription(e.target.value)}
              rows={5}
              className="w-full p-3 rounded-xl border border-earth-400 bg-white resize-y"
            />

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setEditingIdea(null)}
                disabled={savingEdit}
                className="flex-1 border border-earth-400 py-3 rounded-xl font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdateIdea}
                disabled={savingEdit}
                className="flex-1 bg-taupe-900 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
              >
                {savingEdit ? 'Updating...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Workspace;
