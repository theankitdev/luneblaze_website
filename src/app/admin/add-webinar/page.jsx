'use client';

import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import _sidebar from '@/components/admin/_sidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { isAuthenticated } from '@/services/admin-auth';
import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('@tinymce/tinymce-react').then((m) => m.Editor), {
	ssr: false,
	loading: () => <p>Editor load ho raha hai...</p>,
});

// Self-hosted TinyMCE (CDN se), GPL license ke saath
const TINYMCE_SRC = 'https://cdn.jsdelivr.net/npm/tinymce@8.11.1/tinymce.min.js';

const inputClass =
	'form-control block w-full px-3 py-1.5 text-base font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-gray-300 rounded transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none';
const labelClass = 'form-label inline-block mb-2 text-gray-700';

const editorConfig = {
	height: 600,
	menubar: 'edit insert view format table tools',
	plugins: 'advlist lists link image media table code fullscreen preview searchreplace wordcount charmap anchor visualblocks',
	toolbar:
		'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | forecolor backcolor | ' +
		'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | ' +
		'link image media table | removeformat code fullscreen preview',
	toolbar_mode: 'wrap',
	paste_data_images: true,
	branding: false,
	content_style: 'body { font-family: Arial, sans-serif; font-size: 16px; }',
};

const initialData = {
	title: '',
	description: '',
	youtube: '',
	webinar_link: '',
	start_time: '',
	end_time: '',
	subtitle: '',
	date: '',
	content: '',
	speaker: '',
	fees: '',
	attendees: '',
	type: '',
};

// Utility function to convert and compress images to WebP
const convertToWebP = (file, quality = 0.8) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = (event) => {
			const img = new Image();
			img.src = event.target.result;
			img.onload = () => {
				const canvas = document.createElement('canvas');
				canvas.width = img.width;
				canvas.height = img.height;
				const ctx = canvas.getContext('2d');
				ctx.drawImage(img, 0, 0);
				canvas.toBlob(
					(blob) => {
						if (blob) {
							resolve(
								new File([blob], file.name.replace(/\.[^.]+$/, '.webp'), {
									type: 'image/webp',
								})
							);
						} else {
							reject(new Error('Canvas to Blob conversion failed'));
						}
					},
					'image/webp',
					quality
				);
			};
			img.onerror = reject;
		};
		reader.onerror = reject;
	});
};

export default function Magzine() {
	const router = useRouter();
	const fileInputRef = useRef(null);

	const [loading, setLoading] = useState(false);
	const [image, setImage] = useState(null);
	const [teachers, setTeachers] = useState([]);
	const [mzData, setMZData] = useState(initialData);

	// Ek hi function se saare fields update
	const updateField = (field, value) => {
		setMZData((prev) => ({ ...prev, [field]: value }));
	};

	const resetForm = () => {
		setMZData(initialData);
		setImage(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	useEffect(() => {
		isAuthenticated('/admin/login', router, false);
	}, [router]);

	useEffect(() => {
		const fetchTeachers = async () => {
			try {
				const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}getAllTeachers.json`);
				if (res.data && res.data.status === 'success') {
					setTeachers(res.data.data);
				} else {
					toast.error('Could not fetch the list of teachers.');
				}
			} catch (error) {
				console.error('Error fetching teachers:', error);
				toast.error('An error occurred while fetching teachers.');
			}
		};

		fetchTeachers();
	}, []);

	const handleSubmit = async (e) => {
		e.preventDefault();

		const { title, description, youtube, subtitle, date, content, speaker, start_time, end_time, webinar_link, fees, attendees, type } = mzData;

		// Khali editor bhi "<p><br></p>" deta hai, isliye tags hata kar check
		const hasContent =
			content.replace(/<[^>]*>|&nbsp;/g, '').trim() !== '' || /<(img|table|iframe|video)/i.test(content);

		if (!title || !description || !image || !subtitle || !date || !hasContent || !start_time || !end_time || !webinar_link || !fees || !attendees || !speaker || !type) {
			toast.error('All fields are required', {
				position: 'top-center',
			});
			return;
		}

		const data = new FormData();
		data.append('title', title);
		data.append('description', description);
		data.append('youtube_link', youtube);
		data.append('webinar_link', webinar_link);
		data.append('start_time', start_time);
		data.append('end_time', end_time);
		data.append('image', image);
		data.append('subtitle', subtitle);
		data.append('session_date', date);
		data.append('content', content);
		data.append('speaker', speaker);
		data.append('fees', fees);
		data.append('attendees', attendees);
		data.append('type', type);

		try {
			setLoading(true);

			const res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}addSession.json`, data, {
				headers: { 'Content-Type': 'multipart/form-data' },
			});

			if (res.status === 200) {
				toast.success('Session Added', {
					position: 'top-center',
				});
				resetForm();
			} else {
				toast.error('Session failed!', {
					position: 'top-center',
				});
			}
		} catch (err) {
			toast.error('Submission failed! ' + (err.response?.data?.message || err.message), {
				position: 'top-center',
			});
		} finally {
			setLoading(false);
		}
	};

	const handlePictureChange = async (e) => {
		const file = e.target.files[0];
		if (!file) return;

		try {
			const webpFile = await convertToWebP(file);
			setImage(webpFile);
			toast.success('Image converted to WebP format', {
				position: 'top-center',
			});
		} catch (error) {
			console.error('Error converting image:', error);
			setImage(null);
			toast.error('Failed to convert image', {
				position: 'top-center',
			});
		}
	};

	return (
		<>
			<div style={{ display: 'flex' }}>
				<_sidebar />
				<div style={{ flex: 1, minWidth: 0 }}>
					<div style={{ width: '70vw' }} className="mx-auto py-8">
						<h3>Add Webinar Video</h3>
						<div className="block p-6 rounded-lg shadow-lg bg-white">
							<form onSubmit={handleSubmit}>
								<div className="form-group mb-6">
									<label htmlFor="title" className={labelClass}>Webinar Title</label>
									<input type="text" id="title" className={inputClass} placeholder="Session Title" value={mzData.title} onChange={(e) => updateField('title', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="subtitle" className={labelClass}>Webinar Subtitle (write as like placeholder for SEO friendly)</label>
									<input type="text" id="subtitle" className={inputClass} placeholder="assessment-framework-of-sqaa" value={mzData.subtitle} onChange={(e) => updateField('subtitle', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="description" className={labelClass}>Brief about Topic (Overview)</label>
									<textarea id="description" className={inputClass} placeholder="Webinar Brief" value={mzData.description} onChange={(e) => updateField('description', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="link" className={labelClass}>Youtube Link</label>
									<input type="text" id="link" className={inputClass} placeholder="Youtube Link" value={mzData.youtube} onChange={(e) => updateField('youtube', e.target.value)} />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="google_link" className={labelClass}>Google Meet Link</label>
									<input type="text" id="google_link" className={inputClass} placeholder="Google Meet Link" value={mzData.webinar_link} onChange={(e) => updateField('webinar_link', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="fees" className={labelClass}>Registration Fees</label>
									<input type="text" id="fees" className={inputClass} placeholder="Registration Fees" value={mzData.fees} onChange={(e) => updateField('fees', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="speaker" className={labelClass}>Speaker</label>
									<select id="speaker" className={inputClass} value={mzData.speaker} onChange={(e) => updateField('speaker', e.target.value)} required>
										<option value="">Select Speaker *</option>
										{teachers.map((teacher) => (
											<option key={teacher.teacher_id} value={teacher.teacher_name}>
												{teacher.teacher_name}
											</option>
										))}
									</select>
								</div>

								<div className="form-group mb-6">
									<label htmlFor="type" className={labelClass}>Type</label>
									<select id="type" className={inputClass} value={mzData.type} onChange={(e) => updateField('type', e.target.value)} required>
										<option value="">Select Type *</option>
										<option value="NAAC">NAAC</option>
										<option value="SQAAF">SQAAF</option>
									</select>
								</div>

								<div className="form-group mb-6">
									<label htmlFor="attendees" className={labelClass}>Attendees</label>
									<input type="text" id="attendees" className={inputClass} placeholder="Attendees" value={mzData.attendees} onChange={(e) => updateField('attendees', e.target.value)} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="image" className={labelClass}>Webinar Related Image</label>
									<input type="file" id="image" className="form-control" accept="image/*" onChange={handlePictureChange} ref={fileInputRef} required />
								</div>

								<div className="form-group mb-6">
									<label htmlFor="date" className={labelClass}>Webinar Date</label>
									<input type="date" id="date" className={inputClass} value={mzData.date} onChange={(e) => updateField('date', e.target.value)} required />
								</div>

								<div className="flex gap-4 mb-6">
									<div className="form-group w-1/2">
										<label htmlFor="start_time" className={labelClass}>Webinar start time</label>
										<input type="time" id="start_time" className={inputClass} value={mzData.start_time} onChange={(e) => updateField('start_time', e.target.value)} required />
									</div>
									<div className="form-group w-1/2">
										<label htmlFor="end_time" className={labelClass}>Webinar End time</label>
										<input type="time" id="end_time" className={inputClass} value={mzData.end_time} onChange={(e) => updateField('end_time', e.target.value)} required />
									</div>
								</div>

								<div className="mb-6">
									<span className={labelClass}>Content</span>
									<Editor
										tinymceScriptSrc={TINYMCE_SRC}
										licenseKey="gpl"
										init={editorConfig}
										value={mzData.content}
										onEditorChange={(newContent) => updateField('content', newContent)}
									/>
								</div>

								<button type="submit" disabled={loading} className="px-6 py-2.5 bg-blue-600 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-700 hover:shadow-lg disabled:opacity-60 transition duration-150 ease-in-out">
									{loading ? 'Submitting...' : 'Submit'}
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>

			<ToastContainer />

		</>
	);
}