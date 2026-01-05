import React, { useState, useEffect } from 'react';
import { LicenseEntry, AuthMethod, RelationshipType, ContentType, ApplicationStatus } from './types';
import { LicenseTable } from './components/LicenseTable';
import { StatsCards } from './components/StatsCards';
import { EmailImporter } from './components/EmailImporter';
import { EditModal } from './components/EditModal';
import { Plus, Wand2, ShieldCheck, Search, Filter, ChevronDown, RotateCcw } from 'lucide-react';

const LOCAL_STORAGE_KEY = '91app-license-data-v5';

const App: React.FC = () => {
  const [entries, setEntries] = useState<LicenseEntry[]>([]);
  const [isImporterOpen, setIsImporterOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<Partial<LicenseEntry> | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  
  // New Filter States
  const [filterYear, setFilterYear] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Load data on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load local storage data");
      }
    } else {
      // Default Initial Data based on user request
      const defaultData: LicenseEntry[] = [
        {
          id: '1',
          brand: 'Whoscall',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '知名企業合作認證區 (Link)',
          emailSubject: '【合作授權-懇請核示】Whoscall官網 91APP LOGO使用授權',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '已撤除',
          expiryDate: '',
          applicant: 'UPD-Reona',
          applicationDate: '2022-04-01'
        },
        {
          id: '2',
          brand: 'AppWorks School',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '成功案例 (Link)',
          emailSubject: '【懇請芳哥核示】91APP - AppWorks School 招募合作企業 Logo 露出授權',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '已撤除',
          expiryDate: '',
          applicant: 'HR-Betty',
          applicationDate: '2023-01-01'
        },
        {
          id: '3',
          brand: 'KryptoGO',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '活動頁',
          location: 'NFT 福袋活動頁 (Link)',
          emailSubject: 'KryptoGO NFT 聯名活動合作: 請協助檢視新聞稿與活動官網檢視',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Ann',
          applicationDate: '2023-01-01'
        },
        {
          id: '4',
          brand: 'BOXFUL',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '【懇請核示】第三方倉儲合作夥伴 BOXFUL - 申請 91APP LOGO 授權使用',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'OD-Henry',
          applicationDate: '2023-04-01'
        },
        {
          id: '5',
          brand: '意藍資訊',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '簡報',
          location: '發表會簡報',
          emailSubject: '【(急件)懇請核示-LOGO授權】Re: 意藍產品發票使用91APP logo需求',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '一次性',
          expiryDate: '',
          applicant: 'USD-Simon',
          applicationDate: '2023-07-01'
        },
        {
          id: '6',
          brand: 'beBit TECH (微拓科技股份有限公司)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '【91APP logo 露出申請】合作夥伴 beBit TECH 官網',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Erin',
          applicationDate: '2023-07-01'
        },
        {
          id: '7',
          brand: 'dipp (點譜數位有限公司)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link) 用戶專屬頁面 (Link)',
          emailSubject: '【懇請核示】dipp 點譜數位申請 91APP Logo 授權使用',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: 'Logo反黑使用',
          expiryDate: '',
          applicant: 'UPD-Erin',
          applicationDate: '2023-07-01'
        },
        {
          id: '8',
          brand: 'PicSee',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '成功案例 (Link)',
          emailSubject: '【懇請核示】短網址服務商 PicSee - 申請 91APP LOGO 授權使用',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Matt',
          applicationDate: '2023-10-01'
        },
        {
          id: '9',
          brand: 'AppWorsk School',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '文宣',
          location: '文宣',
          emailSubject: '【懇請核示】AppWorsk School 「數位發展部數位產業署─數位青年T大使推動計畫」X 91APP - 申請 91APP LOGO 授權使用',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '一次性',
          expiryDate: '',
          applicant: 'HR-Kevin',
          applicationDate: '2023-10-01'
        },
        {
          id: '10',
          brand: '關鍵評論網',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '新聞稿',
          location: '新聞稿封面(Link)',
          emailSubject: '【懇請核示】TNL 合作新聞稿配圖 - 91APP LOGO 授權申請',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'CEOO-Jill',
          applicationDate: '2024-01-01'
        },
        {
          id: '11',
          brand: 'Google Cloud',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '影片',
          location: '影片封面(Link)',
          emailSubject: '【懇請核示】Google Cloud Cloudversation 專題影片 - 91APP LOGO 授權申請',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'CEOO-Fran',
          applicationDate: '2024-04-01'
        },
        {
          id: '12',
          brand: '台灣大哥大',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '活動',
          location: '2024未來商務展現場背板與DM',
          emailSubject: '【懇請核示】台灣大哥大「安心Call」參展(2024未來商務展) - 91APP LOGO授權申請',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '一次性',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-04-01'
        },
        {
          id: '13',
          brand: 'Livebuy',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '【懇請核示】合作夥伴Livebuy官網合作露出 - 91APP LOGO授權申請',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Helen',
          applicationDate: '2024-07-01'
        },
        {
          id: '14',
          brand: '圖靈數位股份有限公司',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '【91APP 商標授權申請】合作夥伴 - 圖靈數位',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Trista',
          applicationDate: '2024-07-01'
        },
        {
          id: '15',
          brand: 'Insider (新加坡商全知科技股份有限公司)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 Insider',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Erin',
          applicationDate: '2024-07-01'
        },
        {
          id: '16',
          brand: 'Tagnology (奧勝提克科技有限公司)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 Tagnology',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '歸類為「開店平台」',
          expiryDate: '',
          applicant: 'UPD-Erin',
          applicationDate: '2024-07-01'
        },
        {
          id: '17',
          brand: 'Omnichat (全通路科技有限公司)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 Omnichat',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Erin',
          applicationDate: '2024-07-01'
        },
        {
          id: '18',
          brand: '漸強實驗室',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 漸強實驗室',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '歸類為「開店平台」',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-07-01'
        },
        {
          id: '19',
          brand: 'Super8',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 Super8',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-07-01'
        },
        {
          id: '20',
          brand: '玩藝國際(168money)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 玩藝國際(168money)',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-07-01'
        },
        {
          id: '21',
          brand: 'Rosetta.ai',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 Rosetta.ai',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: 'Logo反灰使用',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-07-01'
        },
        {
          id: '22',
          brand: 'CMT 申己義資網 (POS101)',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '合作夥伴 (Link)',
          emailSubject: '[91APP 商標授權申請] 合作夥伴 CMT 申己義資網 (POS101)',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '',
          expiryDate: '',
          applicant: 'UPD-Roger',
          applicationDate: '2024-07-01'
        },
        {
          id: '23',
          brand: '域動行銷',
          relationship: RelationshipType.PARTNER,
          contentType: ContentType.TRADEMARK,
          usage: '活動',
          location: '活動宣傳主視覺與輸出物',
          emailSubject: '【懇請核示】合作夥伴域動行銷 - 申請 91APP LOGO 授權使用',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.APPROVED,
          remarks: '一次性',
          expiryDate: '',
          applicant: 'CEOO-Fran',
          applicationDate: '2024-07-01'
        },
        {
          id: '24',
          brand: 'DMA',
          relationship: RelationshipType.ASSOCIATION,
          contentType: ContentType.TRADEMARK,
          usage: '官網',
          location: '會員公司頁面(Link)',
          emailSubject: '【懇請核示】DMA 會員公司露出 - 91APP LOGO 授權申請',
          authMethod: AuthMethod.EMAIL_CONSENT,
          status: ApplicationStatus.PROCESSING,
          remarks: '入會期間',
          expiryDate: '',
          applicant: 'CEOO-Rachel',
          applicationDate: '2025-01-01'
        },
      ];

      // Sort by Application Date Descending (Newest first)
      setEntries(defaultData.sort((a, b) => b.applicationDate.localeCompare(a.applicationDate)));
    }
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleAdd = () => {
    setEditingEntry(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (entry: LicenseEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleSave = (data: Omit<LicenseEntry, 'id'> & { id?: string }) => {
    if (data.id) {
      // Update existing
      setEntries(prev => prev.map(e => e.id === data.id ? { ...data, id: data.id! } as LicenseEntry : e));
    } else {
      // Create new
      const newEntry: LicenseEntry = {
        ...data,
        id: crypto.randomUUID(),
      } as LicenseEntry;
      setEntries(prev => [newEntry, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('確定要刪除這筆資料嗎？')) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleCycleStatus = (id: string, currentStatus: ApplicationStatus) => {
    const nextStatusMap: Record<ApplicationStatus, ApplicationStatus> = {
      [ApplicationStatus.PROCESSING]: ApplicationStatus.APPROVED,
      [ApplicationStatus.APPROVED]: ApplicationStatus.REJECTED,
      [ApplicationStatus.REJECTED]: ApplicationStatus.PROCESSING,
    };
    const nextStatus = nextStatusMap[currentStatus];
    setEntries(prev => prev.map(e => e.id === id ? { ...e, status: nextStatus } : e));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setEntries(prev => {
      const newEntries = [...prev];
      [newEntries[index - 1], newEntries[index]] = [newEntries[index], newEntries[index - 1]];
      return newEntries;
    });
  };

  const handleMoveDown = (index: number) => {
    if (index === entries.length - 1) return;
    setEntries(prev => {
      const newEntries = [...prev];
      [newEntries[index], newEntries[index + 1]] = [newEntries[index + 1], newEntries[index]];
      return newEntries;
    });
  };

  const handleImport = (importedData: Partial<LicenseEntry>) => {
    setEditingEntry(importedData);
    setIsModalOpen(true); 
  };

  const resetFilters = () => {
    setFilterYear('ALL');
    setFilterStatus('ALL');
  };

  // Filter Logic
  const filteredEntries = entries.filter(e => {
    // 1. Text Search
    const matchesSearch = 
      e.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.emailSubject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.usage.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Year Filter
    if (filterYear !== 'ALL') {
      if (!e.applicationDate.startsWith(filterYear)) return false;
    }

    // 3. Status Filter
    if (filterStatus !== 'ALL') {
      if (filterStatus === 'PROCESSING') {
        if (e.status !== ApplicationStatus.PROCESSING) return false;
      }
      if (filterStatus === 'COMPLETED') {
        if (e.status === ApplicationStatus.PROCESSING) return false;
        // Completed includes APPROVED and REJECTED
      }
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div>
               <h1 className="text-xl font-bold text-gray-900 leading-none">91APP 商標與內容授權管理系統</h1>
               <span className="text-xs text-gray-500">商標與影音內容申請授權狀況</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative hidden lg:block">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input 
                 type="text" 
                 placeholder="搜尋品牌、信件..." 
                 className="pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all w-64 border border-transparent focus:border-blue-200"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>
             
             <button 
              onClick={() => setIsImporterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 font-medium transition-colors border border-indigo-100"
            >
              <Wand2 size={18} />
              <span className="hidden sm:inline">AI 信件匯入</span>
            </button>
            
            <button 
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm shadow-blue-200"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">新增項目</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsCards entries={entries} />
        
        {/* Mobile Search */}
        <div className="mb-4 flex items-center justify-between lg:hidden">
            <input 
                 type="text" 
                 placeholder="搜尋..." 
                 className="w-full px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>

        {/* Filter Navigation Bar */}
        <div className="mb-6 flex overflow-x-auto pb-1">
          <div className="bg-gray-100 p-1.5 rounded-xl flex items-center gap-2 shadow-inner">
            <div className="flex items-center gap-2 text-sm text-gray-500 px-2">
              <Filter size={16} />
              <span className="font-medium">篩選:</span>
            </div>

            {/* Year Dropdown */}
            <div className="relative">
              <select 
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className={`appearance-none pl-4 pr-9 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  filterYear !== 'ALL' 
                    ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                    : 'bg-transparent text-gray-600 hover:bg-gray-200/50'
                }`}
              >
                <option value="ALL">年份 (全部)</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
              <ChevronDown className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
                 filterYear !== 'ALL' ? 'text-blue-500' : 'text-gray-400'
              }`} />
            </div>

            <div className="w-px h-4 bg-gray-300 mx-1"></div>

            {/* Status Dropdown */}
             <div className="relative">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`appearance-none pl-4 pr-9 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 ${
                  filterStatus !== 'ALL' 
                    ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' 
                    : 'bg-transparent text-gray-600 hover:bg-gray-200/50'
                }`}
              >
                <option value="ALL">進度類別 (全部)</option>
                <option value="PROCESSING">處理中</option>
                <option value="COMPLETED">已完成</option>
              </select>
              <ChevronDown className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
                 filterStatus !== 'ALL' ? 'text-blue-500' : 'text-gray-400'
              }`} />
            </div>

            {/* Reset Button (總表) */}
            {(filterYear !== 'ALL' || filterStatus !== 'ALL') && (
               <button 
                onClick={resetFilters}
                className="ml-2 px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-600 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                title="重置篩選 (總表)"
              >
                <RotateCcw size={12} />
                總表
              </button>
            )}
            
             {/* If no filters active, show "總表" as a disabled-look or active indicator */}
             {filterYear === 'ALL' && filterStatus === 'ALL' && (
                <div className="ml-2 px-3 py-1.5 text-gray-400 text-xs font-medium flex items-center gap-1 select-none">
                  顯示總表
                </div>
             )}
          </div>
        </div>

        <LicenseTable 
          entries={filteredEntries} 
          onDelete={handleDelete}
          onEdit={handleEdit}
          onToggleStatus={handleCycleStatus}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
        />
      </main>

      {/* Modals */}
      <EditModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingEntry}
      />
      
      {isImporterOpen && (
        <EmailImporter 
          onClose={() => setIsImporterOpen(false)}
          onImport={handleImport}
        />
      )}
    </div>
  );
};

export default App;