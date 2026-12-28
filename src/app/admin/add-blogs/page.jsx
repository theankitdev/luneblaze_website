'use client';

import React, { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { isAuthenticated } from '@/services/admin-auth';
import { useRouter } from 'next/navigation';
import _sidebar from '@/components/admin/_sidebar';

const Editor = dynamic(() => import('@tinymce/tinymce-react').then((m) => m.Editor), {
	ssr: false,
	loading: () => <p>Editor load ho raha hai...</p>,
});

// Self-hosted TinyMCE (CDN se), GPL license ke saath
const TINYMCE_SRC = 'https://cdn.jsdelivr.net/npm/tinymce@8.11.1/tinymce.min.js';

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
	font_size_formats: '12px 14px 16px 18px 20px 24px 30px 36px',
	content_style: 'body { font-family: Arial, sans-serif; font-size: 16px; color: #000; }',
};

const inputClass =
	'form-control block w-full px-3 py-1.5 text-base font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-gray-300 rounded transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none';
const labelClass = 'form-label inline-block mb-2 text-gray-700';

const initialData = {
	title: '',
	subtitle: '',
	content: '',
	organisation: 'Luneblaze',
	tags: '',
	date: '',
	section: '',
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

export default function AddBlog() {
	const router = useRouter();
	const [blogImage, setBlogImage] = useState(null);
	const [coverImage, setCoverImage] = useState(null);
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState(initialData);
	const imageInputRef = useRef(null);
	const coverImageInputRef = useRef(null);

	const updateField = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleInputChange = (e) => updateField(e.target.name, e.target.value);

	const resetForm = () => {
		setFormData(initialData);
		setBlogImage(null);
		setCoverImage(null);
		if (imageInputRef.current) imageInputRef.current.value = '';
		if (coverImageInputRef.current) coverImageInputRef.current.value = '';
	};

	const handleImageChange = async (e) => {
		const file = e.target.files[0];
		if (!file) return;

		try {
			const webpFile = await convertToWebP(file);
			setBlogImage(webpFile);
			toast.success('Image converted to WebP format', { position: 'top-center' });
		} catch (error) {
			console.error('Error converting image:', error);
			setBlogImage(null);
			toast.error('Failed to convert image', { position: 'top-center' });
		}
	};

	const handleCoverImageChange = (e) => {
		setCoverImage(e.target.files[0] || null);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const { title, subtitle, content, organisation, tags, date, section } = formData;

		// Sirf khali tags ho to content khali maana jayega
		const hasContent =
			content.replace(/<[^>]*>|&nbsp;/g, '').trim() !== '' || /<(img|table|iframe|video)/i.test(content);

		if (!title || !subtitle || !organisation || !hasContent || !blogImage || !coverImage || !tags || !date || !section) {
			toast.error('All fields are required', { position: 'top-center' });
			return;
		}

		if (blogImage.size > 1000000 || coverImage.size > 1000000) {
			toast.error('Max size for image is 1MB');
			return;
		}

		const data = new FormData();
		data.append('title', title);
		data.append('subtitle', subtitle);
		data.append('content', content);
		data.append('organisation', organisation);
		data.append('blogImage', blogImage);
		data.append('coverImage', coverImage);
		data.append('tags', tags);
		data.append('date', date);
		data.append('section', section);

		setLoading(true);
		try {
			const response = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}addBlog.json`, data);

			if (response.status === 200) {
				toast.success('Blog Added Successfully', { position: 'top-center' });
				resetForm();
			} else {
				toast.error('Failed to add blog', { position: 'top-center' });
			}
		} catch (error) {
			toast.error('Submission failed! ' + (error.response?.data?.message || error.message), {
				position: 'top-center',
			});
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		isAuthenticated('/admin/login', router, false);
	}, [router]);

	return (
		<>
			<ToastContainer />
			<div style={{ display: 'flex' }}>
				<_sidebar />
				<div style={{ flex: 1, minWidth: 0 }}>
					<div className="mx-auto my-8 p-6 rounded-lg shadow-lg bg-white" style={{ width: '70%' }}>
						<div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem', padding: '0.5rem', border: '1px solid gray', borderRadius: '10px' }}>
							Add Blogs
						</div>

						<form onSubmit={handleSubmit}>
							<div className="form-group mb-6">
								<label htmlFor="title" className={labelClass}>Title</label>
								<input type="text" id="title" name="title" className={inputClass} placeholder="Enter title" value={formData.title} onChange={handleInputChange} required />
							</div>

							<div className="form-group mb-6">
								<label htmlFor="subtitle" className={labelClass}>Title for SEO ( Give &apos;-&apos; Dash between the content to show similar at website:write like placeholder)</label>
								<input type="text" id="subtitle" name="subtitle" className={inputClass} placeholder="understanding-the-weightage-of-domains-in-sqaa-framework" value={formData.subtitle} onChange={handleInputChange} required />
							</div>

							<div className="form-group mb-6">
								<label htmlFor="tags" className={labelClass}>Blog Tags</label>
								<input type="text" id="tags" name="tags" className={inputClass} placeholder="add tags in (tag1name/tag2name/) manner" value={formData.tags} onChange={handleInputChange} required />
							</div>

							<div className="form-group mb-6">
								<label htmlFor="date" className={labelClass}>Date</label>
								<input type="date" id="date" name="date" className={inputClass} value={formData.date} onChange={handleInputChange} required />
							</div>

							<div className="form-group mb-6">
								<label htmlFor="section" className={labelClass}>Section</label>
								<select id="section" name="section" className={inputClass} value={formData.section} onChange={handleInputChange} required>
									<option value="">Select Section</option>
									<option value="NAAC">NAAC</option>
									<option value="SQAAF">SQAAF</option>
								</select>
							</div>

							<div className="form-group mb-6">
								<label htmlFor="blogImage" className={labelClass}>Inner Image</label>
								<input type="file" id="blogImage" className="form-control" accept="image/*" ref={imageInputRef} onChange={handleImageChange} required />
							</div>

							<div className="form-group mb-6">
								<label htmlFor="coverImage" className={labelClass}>Outer Image ( Thumbnail )</label>
								<input type="file" id="coverImage" className="form-control" accept="image/*" ref={coverImageInputRef} onChange={handleCoverImageChange} required />
							</div>

							<Editor
								tinymceScriptSrc={TINYMCE_SRC}
								licenseKey="gpl"
								init={editorConfig}
								value={formData.content}
								onEditorChange={(newContent) => updateField('content', newContent)}
							/>

							<p style={{ fontFamily: 'Arial', fontSize: '18px', color: 'green', margin: '8px 0', fontWeight: 'bold' }}>
								N O T E -: Use font-style as Arial, keep the font-size as 16px, and the color of the text as: Black
							</p>

							<button type="submit" disabled={loading} className="px-6 py-2.5 bg-blue-600 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-700 hover:shadow-lg disabled:opacity-60 transition duration-150 ease-in-out">
								{loading ? 'Submitting...' : 'SUBMIT'}
							</button>
						</form>
					</div>
				</div>
			</div>
		</>
	);
}