import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Upload, Shield, User, FileText } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useLocation } from "wouter";

// Step-specific schemas
const step1Schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(1, "Nationality is required"),
  phoneNumber: z.string().min(8, "Valid phone number is required"),
});

const step2Schema = z.object({
  idType: z.enum(["passport", "emirates_id", "driving_license"]),
  idNumber: z.string().min(5, "ID number is required"),
});

const step3Schema = z.object({
  address: z.string().min(10, "Please provide your full address"),
  city: z.string().min(2, "City is required"),
  country: z.string().min(1, "Country is required"),
});

// Combined schema for final submission
const kycFormSchema = step1Schema.merge(step2Schema).merge(step3Schema);

type KYCFormData = z.infer<typeof kycFormSchema>;

export default function KYC() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<{ [key: string]: boolean }>({});

  const form = useForm<KYCFormData>({
    resolver: zodResolver(kycFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      dateOfBirth: "",
      nationality: "",
      idType: "passport",
      idNumber: "",
      address: "",
      city: "",
      country: "",
      phoneNumber: "",
    },
  });

  const handleDocumentUpload = (docType: string) => {
    // Simulate document upload
    setUploadedDocs(prev => ({ ...prev, [docType]: true }));
  };

  const onSubmit = async (data: KYCFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setStep(4);
  };

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  if (step === 4) {
    return (
      <div className="min-h-screen py-12">
        <div className="container px-4 max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12 space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-success" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">KYC Verification Submitted!</h2>
                <p className="text-muted-foreground">
                  Your verification documents have been received and are under review.
                </p>
              </div>
              <Card className="bg-muted/30">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <p className="font-medium">Verification Timeline</p>
                        <p className="text-sm text-muted-foreground">
                          Typically completed within 24-48 hours
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <div className="text-left">
                        <p className="font-medium">Next Steps</p>
                        <p className="text-sm text-muted-foreground">
                          You'll receive an email once verification is complete
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Button onClick={() => setLocation("/dashboard")} className="w-full" data-testid="button-go-dashboard">
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <Badge className="mx-auto bg-primary/10 text-primary border-primary/20">
              <Shield className="h-3 w-3 mr-1" />
              DFSA Compliant KYC
            </Badge>
            <h1 className="text-3xl font-bold">Identity Verification</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Complete your KYC verification to start investing. Your information is
              encrypted and securely stored in compliance with UAE regulations.
            </p>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step 1: Personal Information */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Provide your basic details</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(async (data) => {
                    // Validate only step 1 fields
                    const isValid = await form.trigger(['fullName', 'dateOfBirth', 'nationality', 'phoneNumber']);
                    if (isValid) {
                      setStep(2);
                    }
                  })} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name (as per ID)</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} data-testid="input-full-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} data-testid="input-dob" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="nationality"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nationality</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Emirati, British" {...field} data-testid="input-nationality" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+971 50 123 4567" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormDescription>
                            We'll use this for important account updates
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full" data-testid="button-next-step1">
                      Continue to ID Verification
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          {/* Step 2: ID Verification */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>ID Verification</CardTitle>
                    <CardDescription>Upload your identification documents</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(async (data) => {
                    // Validate only step 2 fields
                    const isValid = await form.trigger(['idType', 'idNumber']);
                    if (isValid && uploadedDocs.front && uploadedDocs.back) {
                      setStep(3);
                    } else if (!uploadedDocs.front || !uploadedDocs.back) {
                      // Could add a toast notification here
                      alert('Please upload both front and back of your ID');
                    }
                  })} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="idType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ID Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-id-type">
                                <SelectValue placeholder="Select ID type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="passport">Passport</SelectItem>
                              <SelectItem value="emirates_id">Emirates ID</SelectItem>
                              <SelectItem value="driving_license">Driving License</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="idNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ID Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your ID number" {...field} data-testid="input-id-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-4">
                      <Label>Upload Documents</Label>
                      <div className="grid gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">Front of ID</p>
                                  <p className="text-sm text-muted-foreground">Clear, full-page scan</p>
                                </div>
                              </div>
                              {uploadedDocs.front ? (
                                <CheckCircle2 className="h-5 w-5 text-success" />
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDocumentUpload("front")}
                                  data-testid="button-upload-front"
                                >
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">Back of ID</p>
                                  <p className="text-sm text-muted-foreground">Clear, full-page scan</p>
                                </div>
                              </div>
                              {uploadedDocs.back ? (
                                <CheckCircle2 className="h-5 w-5 text-success" />
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDocumentUpload("back")}
                                  data-testid="button-upload-back"
                                >
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1" data-testid="button-back-step2">
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={!uploadedDocs.front || !uploadedDocs.back}
                        data-testid="button-next-step2"
                      >
                        Continue to Address
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Address Verification */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Address Verification</CardTitle>
                    <CardDescription>Confirm your residential address</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Address</FormLabel>
                          <FormControl>
                            <Input placeholder="Street address, apartment/unit" {...field} data-testid="input-address" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Dubai" {...field} data-testid="input-city" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., United Arab Emirates" {...field} data-testid="input-country" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Card className="bg-muted/30">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3 text-sm">
                          <Shield className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div className="space-y-1">
                            <p className="font-medium">Data Privacy & Security</p>
                            <p className="text-muted-foreground">
                              Your information is encrypted and stored securely. We comply with UAE data
                              protection laws and DFSA regulations. Your data will only be used for
                              verification purposes.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1" data-testid="button-back-step3">
                        Back
                      </Button>
                      <Button type="submit" className="flex-1" disabled={isSubmitting} data-testid="button-submit-kyc">
                        {isSubmitting ? "Submitting..." : "Submit for Verification"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
