
import React, { useState } from 'react';
import { 
    SchoolInfo, Participation, EquipmentItem, Facility, TeacherInfo, FullForm,
    SPORTS_LIST, EQUIPMENT_LIST, FACILITIES_LIST 
} from './types';
import { SectionTitle, InputGroup } from './components/InputSection';
import { PrintTemplate } from './components/PrintTemplate';
import { 
    Printer, Save, FileText, CheckCircle2, 
    User, School, Trophy, ClipboardList, AlertCircle, RefreshCw,
    HardHat, MapPin, Plus, Trash2, Share2, Link as LinkIcon
} from 'lucide-react';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPrintView, setShowPrintView] = useState(false);
  const [copied, setCopied] = useState(false);

  // بيانات النموذج
  const [teachers, setTeachers] = useState<TeacherInfo[]>([{
    id: Date.now().toString(), name: '', qualification: '', dateOfAppointment: '', ministryId: '',
    experienceYears: '', federationReferee: '', classifiedCoach: '', 
    desiredRefereeCourses: '', desiredCoachingCourses: '',
    homePhone: '', classesTaught: '', quota: '', directorateReferee: '', directorateCoach: '', notes: ''
  }]);
  
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>({ 
    schoolName: '', 
    directorate: '', 
    year: '2024/2025', 
    hostingPreferences: ['', '', '', ''] 
  });

  const [participation, setParticipation] = useState<Participation[]>(SPORTS_LIST.map(s => ({ 
    sport: s, primary: false, elementary: false, secondary: false 
  })));

  const [facilities, setFacilities] = useState<Facility[]>(FACILITIES_LIST.map(f => ({ 
    name: f, status: 'none' 
  })));

  const [equipment, setEquipment] = useState<EquipmentItem[]>(EQUIPMENT_LIST.map(e => ({ 
    name: e, count: '' 
  })));

  const handleDownloadPDF = () => {
    if(!schoolInfo.schoolName || !teachers[0].name) {
        alert("يرجى كتابة اسم المعلم واسم المدرسة أولاً");
        return;
    }
    window.print();
    setIsSubmitted(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    if(window.confirm("هل أنت متأكد من مسح كافة البيانات والبدء من جديد؟")) {
        window.location.reload();
    }
  };

  const updateTeacher = (index: number, field: keyof TeacherInfo, value: string) => {
    const newTeachers = [...teachers];
    newTeachers[index] = { ...newTeachers[index], [field]: value };
    setTeachers(newTeachers);
  };

  const updateHostingPref = (index: number, value: string) => {
    const newPrefs = [...schoolInfo.hostingPreferences];
    newPrefs[index] = value;
    setSchoolInfo({ ...schoolInfo, hostingPreferences: newPrefs });
  };

  const updateEquipmentCount = (index: number, value: string) => {
    const newEquipment = [...equipment];
    newEquipment[index].count = value;
    setEquipment(newEquipment);
  };

  const updateFacilityStatus = (index: number, status: Facility['status']) => {
    const newFacilities = [...facilities];
    newFacilities[index].status = status;
    setFacilities(newFacilities);
  };

  const fullData: FullForm = {
    id: 'temp',
    timestamp: Date.now(),
    teachers,
    schoolInfo,
    participation,
    equipment,
    facilities
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center font-sans" dir="rtl">
        <div className="bg-green-50 p-8 rounded-[3rem] border-2 border-green-200 max-w-md w-full shadow-2xl">
          <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100">
            <CheckCircle2 size={48} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 mb-2">تم تجهيز النموذج بنجاح!</h1>
          <p className="text-slate-600 font-bold mb-8">يرجى إرسال ملف الـ PDF الذي قمت بحفظه إلى مسؤول النشاط الرياضي.</p>
          
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-black transition-all"
          >
            <RefreshCw size={20} /> تعديل البيانات أو طباعة نسخة أخرى
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans" dir="rtl">
      <div className="hidden print:block">
        <PrintTemplate data={fullData} />
      </div>

      <div className="print:hidden">
        <header className="bg-white border-b sticky top-0 z-50 px-4 py-4 shadow-sm">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md">
                <FileText size={24} />
              </div>
              <div>
                <h1 className="text-sm md:text-lg font-black text-slate-800">منصة النشاط الرياضي</h1>
                <p className="text-[10px] text-blue-600 font-black uppercase">إدخال البيانات واستخراج PDF</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl font-bold text-xs transition-all ${copied ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                title="نسخ الرابط لمشاركته"
              >
                {copied ? <CheckCircle2 size={18} /> : <Share2 size={18} />}
                <span className="hidden sm:inline">{copied ? 'تم النسخ!' : 'نسخ رابط النموذج'}</span>
              </button>
              <button onClick={resetForm} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="إعادة تعيين">
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto p-4 pb-40 space-y-10">
          <div className="bg-blue-50 border border-blue-100 p-5 rounded-[2rem] flex items-start gap-4">
            <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                <AlertCircle size={20} />
            </div>
            <p className="text-sm text-blue-800 font-bold leading-relaxed">
                زميلي المعلم، يرجى تعبئة كافة الحقول بدقة. بعد الانتهاء، اضغط على زر <b>"استخراج ملف PDF"</b> الموجود في الأسفل وقم بإرساله للمديرية.
            </p>
          </div>

          {/* بيانات المعلم التفصيلية */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
                <User className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-slate-800">بيانات المعلم / المعلمة</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InputGroup label="الاسم الرباعي" value={teachers[0].name} onChange={v => updateTeacher(0, 'name', v)} />
                <InputGroup label="الرقم الوزاري" value={teachers[0].ministryId} onChange={v => updateTeacher(0, 'ministryId', v)} />
                <InputGroup label="المؤهل العلمي" value={teachers[0].qualification} onChange={v => updateTeacher(0, 'qualification', v)} />
                <InputGroup label="تاريخ التعيين" value={teachers[0].dateOfAppointment} onChange={v => updateTeacher(0, 'dateOfAppointment', v)} />
                <InputGroup label="سنوات الخبرة" value={teachers[0].experienceYears} onChange={v => updateTeacher(0, 'experienceYears', v)} />
                <InputGroup label="هاتف المنزل" value={teachers[0].homePhone} onChange={v => updateTeacher(0, 'homePhone', v)} />
                <InputGroup label="الصفوف التي يدرسها" value={teachers[0].classesTaught} onChange={v => updateTeacher(0, 'classesTaught', v)} />
                <InputGroup label="نصابه من حصص الرياضة" value={teachers[0].quota} onChange={v => updateTeacher(0, 'quota', v)} />
                <InputGroup label="حكم اتحادي (الدرجة)" value={teachers[0].federationReferee} onChange={v => updateTeacher(0, 'federationReferee', v)} />
                <InputGroup label="مدرب مصنف (الدرجة)" value={teachers[0].classifiedCoach} onChange={v => updateTeacher(0, 'classifiedCoach', v)} />
                <div className="md:col-span-2 lg:col-span-3">
                  <InputGroup label="الألعاب التي يجيد تحكيمها على مستوى المديرية" value={teachers[0].directorateReferee} onChange={v => updateTeacher(0, 'directorateReferee', v)} />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <InputGroup label="الألعاب التي يجيد تدريبها على مستوى المديرية" value={teachers[0].directorateCoach} onChange={v => updateTeacher(0, 'directorateCoach', v)} />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <InputGroup label="ملاحظات إضافية" value={teachers[0].notes} onChange={v => updateTeacher(0, 'notes', v)} />
                </div>
            </div>
          </section>

          {/* بيانات المدرسة والاستضافة */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
                <School className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-slate-800">بيانات المدرسة والاستضافة</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <InputGroup label="اسم المدرسة" value={schoolInfo.schoolName} onChange={v => setSchoolInfo({...schoolInfo, schoolName: v})} />
                <InputGroup label="المديرية" value={schoolInfo.directorate} onChange={v => setSchoolInfo({...schoolInfo, directorate: v})} />
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl">
                <label className="block text-slate-700 font-bold mb-4">الألعاب التي ترغب المدرسة باستضافتها:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {schoolInfo.hostingPreferences.map((pref, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <span className="text-slate-400 font-bold">{idx + 1}-</span>
                            <input 
                                type="text"
                                className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="اسم اللعبة"
                                value={pref}
                                onChange={(e) => updateHostingPref(idx, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>
          </section>

          {/* المشاركات الرياضية */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
                <Trophy className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-slate-800">البطولات والمشاركات</h2>
            </div>
            <div className="overflow-x-auto -mx-8">
                <table className="w-full text-center text-sm min-w-[600px]">
                    <thead className="bg-slate-900 text-white">
                        <tr>
                            <th className="p-4 text-right">البطولة</th>
                            <th className="p-4">دنيا (د)</th>
                            <th className="p-4">عليا (ع)</th>
                            <th className="p-4">ثانوي (ث)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {participation.map((p, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 text-right font-black text-slate-700">{p.sport}</td>
                                <td className="p-4"><input type="checkbox" checked={p.primary} onChange={e => { const n = [...participation]; n[idx].primary = e.target.checked; setParticipation(n); }} className="w-6 h-6 accent-blue-600 cursor-pointer" /></td>
                                <td className="p-4"><input type="checkbox" checked={p.elementary} onChange={e => { const n = [...participation]; n[idx].elementary = e.target.checked; setParticipation(n); }} className="w-6 h-6 accent-blue-600 cursor-pointer" /></td>
                                <td className="p-4"><input type="checkbox" checked={p.secondary} onChange={e => { const n = [...participation]; n[idx].secondary = e.target.checked; setParticipation(n); }} className="w-6 h-6 accent-blue-600 cursor-pointer" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </section>

          {/* الأدوات الرياضية (المعدات) */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
                <ClipboardList className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-slate-800">الأدوات الرياضية (العدد الصالح)</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {equipment.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                        <label className="block text-[11px] font-black text-slate-500 mb-2 truncate">
                            {item.name}
                        </label>
                        <input 
                            type="number"
                            placeholder="العدد"
                            className="w-full p-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-center font-bold"
                            value={item.count}
                            onChange={(e) => updateEquipmentCount(idx, e.target.value)}
                        />
                    </div>
                ))}
            </div>
          </section>

          {/* المرافق الرياضية */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-slate-800">المرافق الرياضية</h2>
            </div>
            <div className="overflow-x-auto -mx-8">
                <table className="w-full text-center text-sm min-w-[600px]">
                    <thead className="bg-slate-100 text-slate-700">
                        <tr>
                            <th className="p-4 text-right">الملعب</th>
                            <th className="p-4">قانوني</th>
                            <th className="p-4">غير قانوني</th>
                            <th className="p-4">لا يوجد</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {facilities.map((f, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                                <td className="p-4 text-right font-bold text-slate-700">{f.name}</td>
                                <td className="p-4"><input type="radio" name={`fac-${idx}`} checked={f.status === 'legal'} onChange={() => updateFacilityStatus(idx, 'legal')} className="w-5 h-5 accent-green-600" /></td>
                                <td className="p-4"><input type="radio" name={`fac-${idx}`} checked={f.status === 'non_legal'} onChange={() => updateFacilityStatus(idx, 'non_legal')} className="w-5 h-5 accent-orange-500" /></td>
                                <td className="p-4"><input type="radio" name={`fac-${idx}`} checked={f.status === 'none'} onChange={() => updateFacilityStatus(idx, 'none')} className="w-5 h-5 accent-red-500" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </section>
        </main>

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex justify-center z-50">
            <button 
                onClick={handleDownloadPDF}
                className="w-full max-w-md bg-blue-600 text-white py-5 rounded-[2.2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-blue-700"
            >
                <Printer size={28} /> استخراج ملف PDF للإرسال
            </button>
        </div>
      </div>
    </div>
  );
}
